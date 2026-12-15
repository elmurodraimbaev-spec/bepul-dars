# Gazeta sahifasini rasmdagi gazetaga perspektiva bilan "bosadi" (multiply: buklanish va soyalar saqlanadi)
import cv2, numpy as np, sys, os
base = cv2.imread('np_blue.jpg')
H, W = base.shape[:2]
# rasmdagi gazeta burchaklari (TL, TR, BR, BL), np.jpg o'lchamida
quad = np.float32([[663, 301], [2539, 365], [2461, 1678], [634, 1653]])
for k in sys.argv[1:]:
    page = cv2.imread(f'pages/page-{k}.png')
    ph, pw = page.shape[:2]
    src = np.float32([[0, 0], [pw, 0], [pw, ph], [0, ph]])
    M = cv2.getPerspectiveTransform(src, quad)
    warped = cv2.warpPerspective(page, M, (W, H), flags=cv2.INTER_CUBIC, borderValue=(255, 255, 255))
    # qo'llar gazeta ustida bo'lgan joylarni himoya qilish: teri (sariq-qizg'ish, to'yinganroq) pikselida siyoh qo'yilmaydi
    hsv = cv2.cvtColor(base, cv2.COLOR_BGR2HSV)
    skin = ((hsv[:, :, 0] < 25) & (hsv[:, :, 1] > 45)).astype(np.float32)
    skin = cv2.GaussianBlur(skin, (0, 0), 3)[..., None]
    ink = warped.astype(np.float32) / 255.0
    ink = ink * (1 - skin) + skin
    # siyoh biroz to'qroq/qog'ozga singgan bo'lsin
    out = base.astype(np.float32) * ink
    out = out.clip(0, 255).astype(np.uint8)
    cv2.imwrite(f'photo-{k}.jpg', out, [cv2.IMWRITE_JPEG_QUALITY, 95])
    print('ok', k)
