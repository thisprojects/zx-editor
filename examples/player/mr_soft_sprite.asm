; Software Sprite Export
; Size: 16×24 (2x3 chars)
; Frames: 5
; Pre-shifts: 8 (0-7 pixels)
; Layout: a pixel row at a time, 3 mask/sprite pairs per row
; Mask: Interleaved (mask, sprite pairs)
; A 0 bit in the mask clears the screen: under the sprite and a one pixel outline.

mr_soft_frame0_shift0:
    defb $e0, $07, $0f, $c0, $ff, $00
    defb $e0, $0c, $0f, $60, $ff, $00
    defb $e1, $08, $0f, $20, $ff, $00
    defb $e3, $08, $8f, $20, $ff, $00
    defb $e3, $08, $8f, $20, $ff, $00
    defb $e1, $08, $0f, $20, $ff, $00
    defb $e0, $0c, $0f, $60, $ff, $00
    defb $e0, $07, $0f, $c0, $ff, $00
    defb $f0, $03, $1f, $80, $ff, $00
    defb $f8, $03, $1f, $80, $ff, $00
    defb $f0, $03, $0f, $c0, $ff, $00
    defb $e0, $07, $07, $20, $ff, $00
    defb $e0, $0d, $07, $30, $ff, $00
    defb $e0, $09, $07, $10, $ff, $00
    defb $e0, $01, $47, $00, $ff, $00
    defb $fc, $01, $7f, $00, $ff, $00
    defb $f8, $01, $3f, $00, $ff, $00
    defb $f8, $03, $1f, $80, $ff, $00
    defb $f0, $02, $0f, $40, $ff, $00
    defb $e0, $04, $07, $20, $ff, $00
    defb $c1, $0c, $83, $10, $ff, $00
    defb $c1, $10, $c0, $08, $ff, $00
    defb $c1, $08, $e0, $06, $ff, $00
    defb $e1, $04, $f0, $04, $ff, $00

mr_soft_frame0_shift1:
    defb $f0, $03, $07, $e0, $ff, $00
    defb $f0, $06, $07, $30, $ff, $00
    defb $f0, $04, $87, $10, $ff, $00
    defb $f1, $04, $c7, $10, $ff, $00
    defb $f1, $04, $c7, $10, $ff, $00
    defb $f0, $04, $87, $10, $ff, $00
    defb $f0, $06, $07, $30, $ff, $00
    defb $f0, $03, $07, $e0, $ff, $00
    defb $f8, $01, $0f, $c0, $ff, $00
    defb $fc, $01, $0f, $c0, $ff, $00
    defb $f8, $01, $07, $e0, $ff, $00
    defb $f0, $03, $03, $90, $ff, $00
    defb $f0, $06, $03, $98, $ff, $00
    defb $f0, $04, $03, $88, $ff, $00
    defb $f0, $00, $23, $80, $ff, $00
    defb $fe, $00, $3f, $80, $ff, $00
    defb $fc, $00, $1f, $80, $ff, $00
    defb $fc, $01, $0f, $c0, $ff, $00
    defb $f8, $01, $07, $20, $ff, $00
    defb $f0, $02, $03, $10, $ff, $00
    defb $e0, $06, $c1, $08, $ff, $00
    defb $e0, $08, $e0, $04, $7f, $00
    defb $e0, $04, $f0, $03, $7f, $00
    defb $f0, $02, $f8, $02, $7f, $00

mr_soft_frame0_shift2:
    defb $f8, $01, $03, $f0, $ff, $00
    defb $f8, $03, $03, $18, $ff, $00
    defb $f8, $02, $43, $08, $ff, $00
    defb $f8, $02, $e3, $08, $ff, $00
    defb $f8, $02, $e3, $08, $ff, $00
    defb $f8, $02, $43, $08, $ff, $00
    defb $f8, $03, $03, $18, $ff, $00
    defb $f8, $01, $03, $f0, $ff, $00
    defb $fc, $00, $07, $e0, $ff, $00
    defb $fe, $00, $07, $e0, $ff, $00
    defb $fc, $00, $03, $f0, $ff, $00
    defb $f8, $01, $01, $c8, $ff, $00
    defb $f8, $03, $01, $4c, $ff, $00
    defb $f8, $02, $01, $44, $ff, $00
    defb $f8, $00, $11, $40, $ff, $00
    defb $ff, $00, $1f, $40, $ff, $00
    defb $fe, $00, $0f, $40, $ff, $00
    defb $fe, $00, $07, $e0, $ff, $00
    defb $fc, $00, $03, $90, $ff, $00
    defb $f8, $01, $01, $08, $ff, $00
    defb $f0, $03, $60, $04, $ff, $00
    defb $f0, $04, $70, $02, $3f, $00
    defb $f0, $02, $78, $01, $3f, $80
    defb $f8, $01, $7c, $01, $3f, $00

mr_soft_frame0_shift3:
    defb $fc, $00, $01, $f8, $ff, $00
    defb $fc, $01, $01, $8c, $ff, $00
    defb $fc, $01, $21, $04, $ff, $00
    defb $fc, $01, $71, $04, $ff, $00
    defb $fc, $01, $71, $04, $ff, $00
    defb $fc, $01, $21, $04, $ff, $00
    defb $fc, $01, $01, $8c, $ff, $00
    defb $fc, $00, $01, $f8, $ff, $00
    defb $fe, $00, $03, $70, $ff, $00
    defb $ff, $00, $03, $70, $ff, $00
    defb $fe, $00, $01, $78, $ff, $00
    defb $fc, $00, $00, $e4, $ff, $00
    defb $fc, $01, $00, $a6, $ff, $00
    defb $fc, $01, $00, $22, $ff, $00
    defb $fc, $00, $08, $20, $ff, $00
    defb $ff, $00, $8f, $20, $ff, $00
    defb $ff, $00, $07, $20, $ff, $00
    defb $ff, $00, $03, $70, $ff, $00
    defb $fe, $00, $01, $48, $ff, $00
    defb $fc, $00, $00, $84, $ff, $00
    defb $f8, $01, $30, $82, $7f, $00
    defb $f8, $02, $38, $01, $1f, $00
    defb $f8, $01, $3c, $00, $1f, $c0
    defb $fc, $00, $3e, $80, $1f, $80

mr_soft_frame0_shift4:
    defb $fe, $00, $00, $7c, $ff, $00
    defb $fe, $00, $00, $c6, $ff, $00
    defb $fe, $00, $10, $82, $ff, $00
    defb $fe, $00, $38, $82, $ff, $00
    defb $fe, $00, $38, $82, $ff, $00
    defb $fe, $00, $10, $82, $ff, $00
    defb $fe, $00, $00, $c6, $ff, $00
    defb $fe, $00, $00, $7c, $ff, $00
    defb $ff, $00, $01, $38, $ff, $00
    defb $ff, $00, $81, $38, $ff, $00
    defb $ff, $00, $00, $3c, $ff, $00
    defb $fe, $00, $00, $72, $7f, $00
    defb $fe, $00, $00, $d3, $7f, $00
    defb $fe, $00, $00, $91, $7f, $00
    defb $fe, $00, $04, $10, $7f, $00
    defb $ff, $00, $c7, $10, $ff, $00
    defb $ff, $00, $83, $10, $ff, $00
    defb $ff, $00, $81, $38, $ff, $00
    defb $ff, $00, $00, $24, $ff, $00
    defb $fe, $00, $00, $42, $7f, $00
    defb $fc, $00, $18, $c1, $3f, $00
    defb $fc, $01, $1c, $00, $0f, $80
    defb $fc, $00, $1e, $80, $0f, $60
    defb $fe, $00, $1f, $40, $0f, $40

mr_soft_frame0_shift5:
    defb $ff, $00, $00, $3e, $7f, $00
    defb $ff, $00, $00, $63, $7f, $00
    defb $ff, $00, $08, $41, $7f, $00
    defb $ff, $00, $1c, $41, $7f, $00
    defb $ff, $00, $1c, $41, $7f, $00
    defb $ff, $00, $08, $41, $7f, $00
    defb $ff, $00, $00, $63, $7f, $00
    defb $ff, $00, $00, $3e, $7f, $00
    defb $ff, $00, $80, $1c, $ff, $00
    defb $ff, $00, $c0, $1c, $ff, $00
    defb $ff, $00, $80, $1e, $7f, $00
    defb $ff, $00, $00, $39, $3f, $00
    defb $ff, $00, $00, $69, $3f, $80
    defb $ff, $00, $00, $48, $3f, $80
    defb $ff, $00, $02, $08, $3f, $00
    defb $ff, $00, $e3, $08, $ff, $00
    defb $ff, $00, $c1, $08, $ff, $00
    defb $ff, $00, $c0, $1c, $ff, $00
    defb $ff, $00, $80, $12, $7f, $00
    defb $ff, $00, $00, $21, $3f, $00
    defb $fe, $00, $0c, $60, $1f, $80
    defb $fe, $00, $0e, $80, $07, $40
    defb $fe, $00, $0f, $40, $07, $30
    defb $ff, $00, $0f, $20, $87, $20

mr_soft_frame0_shift6:
    defb $ff, $00, $80, $1f, $3f, $00
    defb $ff, $00, $80, $31, $3f, $80
    defb $ff, $00, $84, $20, $3f, $80
    defb $ff, $00, $8e, $20, $3f, $80
    defb $ff, $00, $8e, $20, $3f, $80
    defb $ff, $00, $84, $20, $3f, $80
    defb $ff, $00, $80, $31, $3f, $80
    defb $ff, $00, $80, $1f, $3f, $00
    defb $ff, $00, $c0, $0e, $7f, $00
    defb $ff, $00, $e0, $0e, $7f, $00
    defb $ff, $00, $c0, $0f, $3f, $00
    defb $ff, $00, $80, $1c, $1f, $80
    defb $ff, $00, $80, $34, $1f, $c0
    defb $ff, $00, $80, $24, $1f, $40
    defb $ff, $00, $81, $04, $1f, $00
    defb $ff, $00, $f1, $04, $ff, $00
    defb $ff, $00, $e0, $04, $ff, $00
    defb $ff, $00, $e0, $0e, $7f, $00
    defb $ff, $00, $c0, $09, $3f, $00
    defb $ff, $00, $80, $10, $1f, $80
    defb $ff, $00, $06, $30, $0f, $40
    defb $ff, $00, $07, $40, $03, $20
    defb $ff, $00, $07, $20, $83, $18
    defb $ff, $00, $87, $10, $c3, $10

mr_soft_frame0_shift7:
    defb $ff, $00, $c0, $0f, $1f, $80
    defb $ff, $00, $c0, $18, $1f, $c0
    defb $ff, $00, $c2, $10, $1f, $40
    defb $ff, $00, $c7, $10, $1f, $40
    defb $ff, $00, $c7, $10, $1f, $40
    defb $ff, $00, $c2, $10, $1f, $40
    defb $ff, $00, $c0, $18, $1f, $c0
    defb $ff, $00, $c0, $0f, $1f, $80
    defb $ff, $00, $e0, $07, $3f, $00
    defb $ff, $00, $f0, $07, $3f, $00
    defb $ff, $00, $e0, $07, $1f, $80
    defb $ff, $00, $c0, $0e, $0f, $40
    defb $ff, $00, $c0, $1a, $0f, $60
    defb $ff, $00, $c0, $12, $0f, $20
    defb $ff, $00, $c0, $02, $8f, $00
    defb $ff, $00, $f8, $02, $ff, $00
    defb $ff, $00, $f0, $02, $7f, $00
    defb $ff, $00, $f0, $07, $3f, $00
    defb $ff, $00, $e0, $04, $1f, $80
    defb $ff, $00, $c0, $08, $0f, $40
    defb $ff, $00, $83, $18, $07, $20
    defb $ff, $00, $83, $20, $81, $10
    defb $ff, $00, $83, $10, $c1, $0c
    defb $ff, $00, $c3, $08, $e1, $08

mr_soft_frame1_shift0:
    defb $ff, $00, $ff, $00, $ff, $00
    defb $f0, $00, $0f, $00, $ff, $00
    defb $e0, $07, $0f, $e0, $ff, $00
    defb $e0, $0c, $0f, $20, $ff, $00
    defb $e1, $08, $8f, $20, $ff, $00
    defb $e3, $08, $8f, $20, $ff, $00
    defb $e1, $08, $87, $20, $ff, $00
    defb $e0, $0c, $87, $30, $ff, $00
    defb $e0, $06, $07, $30, $ff, $00
    defb $f0, $03, $07, $c0, $ff, $00
    defb $f0, $03, $1f, $80, $ff, $00
    defb $e0, $07, $1f, $80, $ff, $00
    defb $80, $0d, $0f, $40, $ff, $00
    defb $80, $31, $07, $60, $ff, $00
    defb $84, $21, $03, $30, $ff, $00
    defb $8c, $01, $03, $18, $ff, $00
    defb $f8, $01, $03, $00, $ff, $00
    defb $f8, $03, $1f, $80, $ff, $00
    defb $f0, $02, $07, $c0, $ff, $00
    defb $c0, $06, $07, $70, $ff, $00
    defb $00, $1c, $07, $10, $ff, $00
    defb $01, $70, $87, $30, $ff, $00
    defb $07, $40, $83, $30, $ff, $00
    defb $0f, $60, $83, $18, $ff, $00

mr_soft_frame1_shift1:
    defb $ff, $00, $ff, $00, $ff, $00
    defb $f8, $00, $07, $00, $ff, $00
    defb $f0, $03, $07, $f0, $ff, $00
    defb $f0, $06, $07, $10, $ff, $00
    defb $f0, $04, $c7, $10, $ff, $00
    defb $f1, $04, $c7, $10, $ff, $00
    defb $f0, $04, $c3, $10, $ff, $00
    defb $f0, $06, $43, $18, $ff, $00
    defb $f0, $03, $03, $18, $ff, $00
    defb $f8, $01, $03, $e0, $ff, $00
    defb $f8, $01, $0f, $c0, $ff, $00
    defb $f0, $03, $0f, $c0, $ff, $00
    defb $c0, $06, $07, $a0, $ff, $00
    defb $c0, $18, $03, $b0, $ff, $00
    defb $c2, $10, $01, $98, $ff, $00
    defb $c6, $00, $01, $8c, $ff, $00
    defb $fc, $00, $01, $80, $ff, $00
    defb $fc, $01, $0f, $c0, $ff, $00
    defb $f8, $01, $03, $60, $ff, $00
    defb $e0, $03, $03, $38, $ff, $00
    defb $80, $0e, $03, $08, $ff, $00
    defb $80, $38, $c3, $18, $ff, $00
    defb $83, $20, $c1, $18, $ff, $00
    defb $87, $30, $c1, $0c, $ff, $00

mr_soft_frame1_shift2:
    defb $ff, $00, $ff, $00, $ff, $00
    defb $fc, $00, $03, $00, $ff, $00
    defb $f8, $01, $03, $f8, $ff, $00
    defb $f8, $03, $03, $08, $ff, $00
    defb $f8, $02, $63, $08, $ff, $00
    defb $f8, $02, $e3, $08, $ff, $00
    defb $f8, $02, $61, $08, $ff, $00
    defb $f8, $03, $21, $0c, $ff, $00
    defb $f8, $01, $01, $8c, $ff, $00
    defb $fc, $00, $01, $f0, $ff, $00
    defb $fc, $00, $07, $e0, $ff, $00
    defb $f8, $01, $07, $e0, $ff, $00
    defb $e0, $03, $03, $50, $ff, $00
    defb $e0, $0c, $01, $58, $ff, $00
    defb $e1, $08, $00, $4c, $ff, $00
    defb $e3, $00, $00, $46, $ff, $00
    defb $fe, $00, $00, $40, $ff, $00
    defb $fe, $00, $07, $e0, $ff, $00
    defb $fc, $00, $01, $b0, $ff, $00
    defb $f0, $01, $01, $9c, $ff, $00
    defb $c0, $07, $01, $04, $ff, $00
    defb $c0, $1c, $61, $0c, $ff, $00
    defb $c1, $10, $e0, $0c, $ff, $00
    defb $c3, $18, $e0, $06, $ff, $00

mr_soft_frame1_shift3:
    defb $ff, $00, $ff, $00, $ff, $00
    defb $fe, $00, $01, $00, $ff, $00
    defb $fc, $00, $01, $fc, $ff, $00
    defb $fc, $01, $01, $84, $ff, $00
    defb $fc, $01, $31, $04, $ff, $00
    defb $fc, $01, $71, $04, $ff, $00
    defb $fc, $01, $30, $04, $ff, $00
    defb $fc, $01, $10, $86, $ff, $00
    defb $fc, $00, $00, $c6, $ff, $00
    defb $fe, $00, $00, $78, $ff, $00
    defb $fe, $00, $03, $70, $ff, $00
    defb $fc, $00, $03, $f0, $ff, $00
    defb $f0, $01, $01, $a8, $ff, $00
    defb $f0, $06, $00, $2c, $ff, $00
    defb $f0, $04, $80, $26, $7f, $00
    defb $f1, $00, $80, $23, $7f, $00
    defb $ff, $00, $00, $20, $7f, $00
    defb $ff, $00, $03, $70, $ff, $00
    defb $fe, $00, $00, $58, $ff, $00
    defb $f8, $00, $00, $ce, $ff, $00
    defb $e0, $03, $00, $82, $ff, $00
    defb $e0, $0e, $30, $06, $ff, $00
    defb $e0, $08, $f0, $06, $7f, $00
    defb $e1, $0c, $f0, $03, $7f, $00

mr_soft_frame1_shift4:
    defb $ff, $00, $ff, $00, $ff, $00
    defb $ff, $00, $00, $00, $ff, $00
    defb $fe, $00, $00, $7e, $ff, $00
    defb $fe, $00, $00, $c2, $ff, $00
    defb $fe, $00, $18, $82, $ff, $00
    defb $fe, $00, $38, $82, $ff, $00
    defb $fe, $00, $18, $82, $7f, $00
    defb $fe, $00, $08, $c3, $7f, $00
    defb $fe, $00, $00, $63, $7f, $00
    defb $ff, $00, $00, $3c, $7f, $00
    defb $ff, $00, $01, $38, $ff, $00
    defb $fe, $00, $01, $78, $ff, $00
    defb $f8, $00, $00, $d4, $ff, $00
    defb $f8, $03, $00, $16, $7f, $00
    defb $f8, $02, $40, $13, $3f, $00
    defb $f8, $00, $c0, $11, $3f, $80
    defb $ff, $00, $80, $10, $3f, $00
    defb $ff, $00, $81, $38, $ff, $00
    defb $ff, $00, $00, $2c, $7f, $00
    defb $fc, $00, $00, $67, $7f, $00
    defb $f0, $01, $00, $c1, $7f, $00
    defb $f0, $07, $18, $03, $7f, $00
    defb $f0, $04, $78, $03, $3f, $00
    defb $f0, $06, $f8, $01, $3f, $80

mr_soft_frame1_shift5:
    defb $ff, $00, $ff, $00, $ff, $00
    defb $ff, $00, $80, $00, $7f, $00
    defb $ff, $00, $00, $3f, $7f, $00
    defb $ff, $00, $00, $61, $7f, $00
    defb $ff, $00, $0c, $41, $7f, $00
    defb $ff, $00, $1c, $41, $7f, $00
    defb $ff, $00, $0c, $41, $3f, $00
    defb $ff, $00, $04, $61, $3f, $80
    defb $ff, $00, $00, $31, $3f, $80
    defb $ff, $00, $80, $1e, $3f, $00
    defb $ff, $00, $80, $1c, $ff, $00
    defb $ff, $00, $00, $3c, $ff, $00
    defb $fc, $00, $00, $6a, $7f, $00
    defb $fc, $01, $00, $8b, $3f, $00
    defb $fc, $01, $20, $09, $1f, $80
    defb $fc, $00, $60, $08, $1f, $c0
    defb $ff, $00, $c0, $08, $1f, $00
    defb $ff, $00, $c0, $1c, $ff, $00
    defb $ff, $00, $80, $16, $3f, $00
    defb $fe, $00, $00, $33, $3f, $80
    defb $f8, $00, $00, $e0, $3f, $80
    defb $f8, $03, $0c, $81, $3f, $80
    defb $f8, $02, $3c, $01, $1f, $80
    defb $f8, $03, $7c, $00, $1f, $c0

mr_soft_frame1_shift6:
    defb $ff, $00, $ff, $00, $ff, $00
    defb $ff, $00, $c0, $00, $3f, $00
    defb $ff, $00, $80, $1f, $3f, $80
    defb $ff, $00, $80, $30, $3f, $80
    defb $ff, $00, $86, $20, $3f, $80
    defb $ff, $00, $8e, $20, $3f, $80
    defb $ff, $00, $86, $20, $1f, $80
    defb $ff, $00, $82, $30, $1f, $c0
    defb $ff, $00, $80, $18, $1f, $c0
    defb $ff, $00, $c0, $0f, $1f, $00
    defb $ff, $00, $c0, $0e, $7f, $00
    defb $ff, $00, $80, $1e, $7f, $00
    defb $fe, $00, $00, $35, $3f, $00
    defb $fe, $00, $00, $c5, $1f, $80
    defb $fe, $00, $10, $84, $0f, $c0
    defb $fe, $00, $30, $04, $0f, $60
    defb $ff, $00, $e0, $04, $0f, $00
    defb $ff, $00, $e0, $0e, $7f, $00
    defb $ff, $00, $c0, $0b, $1f, $00
    defb $ff, $00, $00, $19, $1f, $c0
    defb $fc, $00, $00, $70, $1f, $40
    defb $fc, $01, $06, $c0, $1f, $c0
    defb $fc, $01, $1e, $00, $0f, $c0
    defb $fc, $01, $3e, $80, $0f, $60

mr_soft_frame1_shift7:
    defb $ff, $00, $ff, $00, $ff, $00
    defb $ff, $00, $e0, $00, $1f, $00
    defb $ff, $00, $c0, $0f, $1f, $c0
    defb $ff, $00, $c0, $18, $1f, $40
    defb $ff, $00, $c3, $10, $1f, $40
    defb $ff, $00, $c7, $10, $1f, $40
    defb $ff, $00, $c3, $10, $0f, $40
    defb $ff, $00, $c1, $18, $0f, $60
    defb $ff, $00, $c0, $0c, $0f, $60
    defb $ff, $00, $e0, $07, $0f, $80
    defb $ff, $00, $e0, $07, $3f, $00
    defb $ff, $00, $c0, $0f, $3f, $00
    defb $ff, $00, $00, $1a, $1f, $80
    defb $ff, $00, $00, $62, $0f, $c0
    defb $ff, $00, $08, $42, $07, $60
    defb $ff, $00, $18, $02, $07, $30
    defb $ff, $00, $f0, $02, $07, $00
    defb $ff, $00, $f0, $07, $3f, $00
    defb $ff, $00, $e0, $05, $0f, $80
    defb $ff, $00, $80, $0c, $0f, $e0
    defb $fe, $00, $00, $38, $0f, $20
    defb $fe, $00, $03, $e0, $0f, $60
    defb $fe, $00, $0f, $80, $07, $60
    defb $fe, $00, $1f, $c0, $07, $30

mr_soft_frame2_shift0:
    defb $f0, $03, $1f, $c0, $ff, $00
    defb $f0, $06, $0f, $40, $ff, $00
    defb $e0, $04, $0f, $20, $ff, $00
    defb $e1, $08, $8f, $20, $ff, $00
    defb $e3, $08, $8f, $20, $ff, $00
    defb $e0, $08, $0f, $20, $ff, $00
    defb $e0, $0e, $0f, $40, $ff, $00
    defb $e0, $03, $1f, $c0, $ff, $00
    defb $f8, $03, $1f, $00, $ff, $00
    defb $f8, $03, $3f, $80, $ff, $00
    defb $f8, $03, $3f, $80, $ff, $00
    defb $f0, $03, $1f, $80, $ff, $00
    defb $f0, $05, $1f, $c0, $ff, $00
    defb $f0, $05, $1f, $40, $ff, $00
    defb $f0, $05, $1f, $40, $ff, $00
    defb $f0, $01, $1f, $80, $ff, $00
    defb $fc, $01, $1f, $80, $ff, $00
    defb $fc, $01, $0f, $40, $ff, $00
    defb $fc, $01, $0f, $60, $ff, $00
    defb $e0, $01, $0f, $80, $ff, $00
    defb $c0, $0f, $3f, $00, $ff, $00
    defb $c0, $19, $7f, $00, $ff, $00
    defb $c0, $11, $1f, $00, $ff, $00
    defb $c4, $01, $1f, $c0, $ff, $00

mr_soft_frame2_shift1:
    defb $f8, $01, $0f, $e0, $ff, $00
    defb $f8, $03, $07, $20, $ff, $00
    defb $f0, $02, $07, $10, $ff, $00
    defb $f0, $04, $c7, $10, $ff, $00
    defb $f1, $04, $c7, $10, $ff, $00
    defb $f0, $04, $07, $10, $ff, $00
    defb $f0, $07, $07, $20, $ff, $00
    defb $f0, $01, $0f, $e0, $ff, $00
    defb $fc, $01, $0f, $80, $ff, $00
    defb $fc, $01, $1f, $c0, $ff, $00
    defb $fc, $01, $1f, $c0, $ff, $00
    defb $f8, $01, $0f, $c0, $ff, $00
    defb $f8, $02, $0f, $e0, $ff, $00
    defb $f8, $02, $0f, $a0, $ff, $00
    defb $f8, $02, $0f, $a0, $ff, $00
    defb $f8, $00, $0f, $c0, $ff, $00
    defb $fe, $00, $0f, $c0, $ff, $00
    defb $fe, $00, $07, $a0, $ff, $00
    defb $fe, $00, $07, $b0, $ff, $00
    defb $f0, $00, $07, $c0, $ff, $00
    defb $e0, $07, $1f, $80, $ff, $00
    defb $e0, $0c, $3f, $80, $ff, $00
    defb $e0, $08, $0f, $80, $ff, $00
    defb $e2, $00, $0f, $e0, $ff, $00

mr_soft_frame2_shift2:
    defb $fc, $00, $07, $f0, $ff, $00
    defb $fc, $01, $03, $90, $ff, $00
    defb $f8, $01, $03, $08, $ff, $00
    defb $f8, $02, $63, $08, $ff, $00
    defb $f8, $02, $e3, $08, $ff, $00
    defb $f8, $02, $03, $08, $ff, $00
    defb $f8, $03, $03, $90, $ff, $00
    defb $f8, $00, $07, $f0, $ff, $00
    defb $fe, $00, $07, $c0, $ff, $00
    defb $fe, $00, $0f, $e0, $ff, $00
    defb $fe, $00, $0f, $e0, $ff, $00
    defb $fc, $00, $07, $e0, $ff, $00
    defb $fc, $01, $07, $70, $ff, $00
    defb $fc, $01, $07, $50, $ff, $00
    defb $fc, $01, $07, $50, $ff, $00
    defb $fc, $00, $07, $60, $ff, $00
    defb $ff, $00, $07, $60, $ff, $00
    defb $ff, $00, $03, $50, $ff, $00
    defb $ff, $00, $03, $58, $ff, $00
    defb $f8, $00, $03, $60, $ff, $00
    defb $f0, $03, $0f, $c0, $ff, $00
    defb $f0, $06, $1f, $40, $ff, $00
    defb $f0, $04, $07, $40, $ff, $00
    defb $f1, $00, $07, $70, $ff, $00

mr_soft_frame2_shift3:
    defb $fe, $00, $03, $78, $ff, $00
    defb $fe, $00, $01, $c8, $ff, $00
    defb $fc, $00, $01, $84, $ff, $00
    defb $fc, $01, $31, $04, $ff, $00
    defb $fc, $01, $71, $04, $ff, $00
    defb $fc, $01, $01, $04, $ff, $00
    defb $fc, $01, $01, $c8, $ff, $00
    defb $fc, $00, $03, $78, $ff, $00
    defb $ff, $00, $03, $60, $ff, $00
    defb $ff, $00, $07, $70, $ff, $00
    defb $ff, $00, $07, $70, $ff, $00
    defb $fe, $00, $03, $70, $ff, $00
    defb $fe, $00, $03, $b8, $ff, $00
    defb $fe, $00, $03, $a8, $ff, $00
    defb $fe, $00, $03, $a8, $ff, $00
    defb $fe, $00, $03, $30, $ff, $00
    defb $ff, $00, $83, $30, $ff, $00
    defb $ff, $00, $81, $28, $ff, $00
    defb $ff, $00, $81, $2c, $ff, $00
    defb $fc, $00, $01, $30, $ff, $00
    defb $f8, $01, $07, $e0, $ff, $00
    defb $f8, $03, $0f, $20, $ff, $00
    defb $f8, $02, $03, $20, $ff, $00
    defb $f8, $00, $83, $38, $ff, $00

mr_soft_frame2_shift4:
    defb $ff, $00, $01, $3c, $ff, $00
    defb $ff, $00, $00, $64, $ff, $00
    defb $fe, $00, $00, $42, $ff, $00
    defb $fe, $00, $18, $82, $ff, $00
    defb $fe, $00, $38, $82, $ff, $00
    defb $fe, $00, $00, $82, $ff, $00
    defb $fe, $00, $00, $e4, $ff, $00
    defb $fe, $00, $01, $3c, $ff, $00
    defb $ff, $00, $81, $30, $ff, $00
    defb $ff, $00, $83, $38, $ff, $00
    defb $ff, $00, $83, $38, $ff, $00
    defb $ff, $00, $01, $38, $ff, $00
    defb $ff, $00, $01, $5c, $ff, $00
    defb $ff, $00, $01, $54, $ff, $00
    defb $ff, $00, $01, $54, $ff, $00
    defb $ff, $00, $01, $18, $ff, $00
    defb $ff, $00, $c1, $18, $ff, $00
    defb $ff, $00, $c0, $14, $ff, $00
    defb $ff, $00, $c0, $16, $ff, $00
    defb $fe, $00, $00, $18, $ff, $00
    defb $fc, $00, $03, $f0, $ff, $00
    defb $fc, $01, $07, $90, $ff, $00
    defb $fc, $01, $01, $10, $ff, $00
    defb $fc, $00, $41, $1c, $ff, $00

mr_soft_frame2_shift5:
    defb $ff, $00, $80, $1e, $ff, $00
    defb $ff, $00, $80, $32, $7f, $00
    defb $ff, $00, $00, $21, $7f, $00
    defb $ff, $00, $0c, $41, $7f, $00
    defb $ff, $00, $1c, $41, $7f, $00
    defb $ff, $00, $00, $41, $7f, $00
    defb $ff, $00, $00, $72, $7f, $00
    defb $ff, $00, $00, $1e, $ff, $00
    defb $ff, $00, $c0, $18, $ff, $00
    defb $ff, $00, $c1, $1c, $ff, $00
    defb $ff, $00, $c1, $1c, $ff, $00
    defb $ff, $00, $80, $1c, $ff, $00
    defb $ff, $00, $80, $2e, $ff, $00
    defb $ff, $00, $80, $2a, $ff, $00
    defb $ff, $00, $80, $2a, $ff, $00
    defb $ff, $00, $80, $0c, $ff, $00
    defb $ff, $00, $e0, $0c, $ff, $00
    defb $ff, $00, $e0, $0a, $7f, $00
    defb $ff, $00, $e0, $0b, $7f, $00
    defb $ff, $00, $00, $0c, $7f, $00
    defb $fe, $00, $01, $78, $ff, $00
    defb $fe, $00, $03, $c8, $ff, $00
    defb $fe, $00, $00, $88, $ff, $00
    defb $fe, $00, $20, $0e, $ff, $00

mr_soft_frame2_shift6:
    defb $ff, $00, $c0, $0f, $7f, $00
    defb $ff, $00, $c0, $19, $3f, $00
    defb $ff, $00, $80, $10, $3f, $80
    defb $ff, $00, $86, $20, $3f, $80
    defb $ff, $00, $8e, $20, $3f, $80
    defb $ff, $00, $80, $20, $3f, $80
    defb $ff, $00, $80, $39, $3f, $00
    defb $ff, $00, $80, $0f, $7f, $00
    defb $ff, $00, $e0, $0c, $7f, $00
    defb $ff, $00, $e0, $0e, $ff, $00
    defb $ff, $00, $e0, $0e, $ff, $00
    defb $ff, $00, $c0, $0e, $7f, $00
    defb $ff, $00, $c0, $17, $7f, $00
    defb $ff, $00, $c0, $15, $7f, $00
    defb $ff, $00, $c0, $15, $7f, $00
    defb $ff, $00, $c0, $06, $7f, $00
    defb $ff, $00, $f0, $06, $7f, $00
    defb $ff, $00, $f0, $05, $3f, $00
    defb $ff, $00, $f0, $05, $3f, $80
    defb $ff, $00, $80, $06, $3f, $00
    defb $ff, $00, $00, $3c, $ff, $00
    defb $ff, $00, $01, $64, $ff, $00
    defb $ff, $00, $00, $44, $7f, $00
    defb $ff, $00, $10, $07, $7f, $00

mr_soft_frame2_shift7:
    defb $ff, $00, $e0, $07, $3f, $80
    defb $ff, $00, $e0, $0c, $1f, $80
    defb $ff, $00, $c0, $08, $1f, $40
    defb $ff, $00, $c3, $10, $1f, $40
    defb $ff, $00, $c7, $10, $1f, $40
    defb $ff, $00, $c0, $10, $1f, $40
    defb $ff, $00, $c0, $1c, $1f, $80
    defb $ff, $00, $c0, $07, $3f, $80
    defb $ff, $00, $f0, $06, $3f, $00
    defb $ff, $00, $f0, $07, $7f, $00
    defb $ff, $00, $f0, $07, $7f, $00
    defb $ff, $00, $e0, $07, $3f, $00
    defb $ff, $00, $e0, $0b, $3f, $80
    defb $ff, $00, $e0, $0a, $3f, $80
    defb $ff, $00, $e0, $0a, $3f, $80
    defb $ff, $00, $e0, $03, $3f, $00
    defb $ff, $00, $f8, $03, $3f, $00
    defb $ff, $00, $f8, $02, $1f, $80
    defb $ff, $00, $f8, $02, $1f, $c0
    defb $ff, $00, $c0, $03, $1f, $00
    defb $ff, $00, $80, $1e, $7f, $00
    defb $ff, $00, $80, $32, $ff, $00
    defb $ff, $00, $80, $22, $3f, $00
    defb $ff, $00, $88, $03, $3f, $80

mr_soft_frame3_shift0:
    defb $e0, $03, $0f, $c0, $ff, $00
    defb $e0, $0c, $0f, $60, $ff, $00
    defb $e1, $08, $0f, $20, $ff, $00
    defb $e0, $0c, $0f, $20, $ff, $00
    defb $e0, $07, $0f, $20, $ff, $00
    defb $f0, $01, $0f, $e0, $ff, $00
    defb $f8, $03, $0f, $00, $ff, $00
    defb $f0, $03, $3f, $80, $ff, $00
    defb $e0, $05, $1f, $80, $ff, $00
    defb $e0, $0d, $0f, $c0, $ff, $00
    defb $e0, $0d, $0f, $60, $ff, $00
    defb $e0, $05, $07, $20, $ff, $00
    defb $f0, $03, $07, $30, $ff, $00
    defb $f8, $01, $07, $10, $ff, $00
    defb $f8, $01, $07, $00, $ff, $00
    defb $f8, $03, $0f, $80, $ff, $00
    defb $f0, $02, $07, $60, $ff, $00
    defb $f0, $06, $07, $30, $ff, $00
    defb $e0, $04, $87, $10, $ff, $00
    defb $c1, $08, $87, $30, $ff, $00
    defb $c3, $18, $07, $20, $ff, $00
    defb $c3, $10, $07, $60, $ff, $00
    defb $81, $10, $07, $70, $ff, $00
    defb $81, $3c, $07, $00, $ff, $00

mr_soft_frame3_shift1:
    defb $f0, $01, $07, $e0, $ff, $00
    defb $f0, $06, $07, $30, $ff, $00
    defb $f0, $04, $87, $10, $ff, $00
    defb $f0, $06, $07, $10, $ff, $00
    defb $f0, $03, $07, $90, $ff, $00
    defb $f8, $00, $07, $f0, $ff, $00
    defb $fc, $01, $07, $80, $ff, $00
    defb $f8, $01, $1f, $c0, $ff, $00
    defb $f0, $02, $0f, $c0, $ff, $00
    defb $f0, $06, $07, $e0, $ff, $00
    defb $f0, $06, $07, $b0, $ff, $00
    defb $f0, $02, $03, $90, $ff, $00
    defb $f8, $01, $03, $98, $ff, $00
    defb $fc, $00, $03, $88, $ff, $00
    defb $fc, $00, $03, $80, $ff, $00
    defb $fc, $01, $07, $c0, $ff, $00
    defb $f8, $01, $03, $30, $ff, $00
    defb $f8, $03, $03, $18, $ff, $00
    defb $f0, $02, $43, $08, $ff, $00
    defb $e0, $04, $c3, $18, $ff, $00
    defb $e1, $0c, $83, $10, $ff, $00
    defb $e1, $08, $83, $30, $ff, $00
    defb $c0, $08, $83, $38, $ff, $00
    defb $c0, $1e, $83, $00, $ff, $00

mr_soft_frame3_shift2:
    defb $f8, $00, $03, $f0, $ff, $00
    defb $f8, $03, $03, $18, $ff, $00
    defb $f8, $02, $43, $08, $ff, $00
    defb $f8, $03, $03, $08, $ff, $00
    defb $f8, $01, $03, $c8, $ff, $00
    defb $fc, $00, $03, $78, $ff, $00
    defb $fe, $00, $03, $c0, $ff, $00
    defb $fc, $00, $0f, $e0, $ff, $00
    defb $f8, $01, $07, $60, $ff, $00
    defb $f8, $03, $03, $70, $ff, $00
    defb $f8, $03, $03, $58, $ff, $00
    defb $f8, $01, $01, $48, $ff, $00
    defb $fc, $00, $01, $cc, $ff, $00
    defb $fe, $00, $01, $44, $ff, $00
    defb $fe, $00, $01, $40, $ff, $00
    defb $fe, $00, $03, $e0, $ff, $00
    defb $fc, $00, $01, $98, $ff, $00
    defb $fc, $01, $01, $8c, $ff, $00
    defb $f8, $01, $21, $04, $ff, $00
    defb $f0, $02, $61, $0c, $ff, $00
    defb $f0, $06, $c1, $08, $ff, $00
    defb $f0, $04, $c1, $18, $ff, $00
    defb $e0, $04, $41, $1c, $ff, $00
    defb $e0, $0f, $41, $00, $ff, $00

mr_soft_frame3_shift3:
    defb $fc, $00, $01, $78, $ff, $00
    defb $fc, $01, $01, $8c, $ff, $00
    defb $fc, $01, $21, $04, $ff, $00
    defb $fc, $01, $01, $84, $ff, $00
    defb $fc, $00, $01, $e4, $ff, $00
    defb $fe, $00, $01, $3c, $ff, $00
    defb $ff, $00, $01, $60, $ff, $00
    defb $fe, $00, $07, $70, $ff, $00
    defb $fc, $00, $03, $b0, $ff, $00
    defb $fc, $01, $01, $b8, $ff, $00
    defb $fc, $01, $01, $ac, $ff, $00
    defb $fc, $00, $00, $a4, $ff, $00
    defb $fe, $00, $00, $66, $ff, $00
    defb $ff, $00, $00, $22, $ff, $00
    defb $ff, $00, $00, $20, $ff, $00
    defb $ff, $00, $01, $70, $ff, $00
    defb $fe, $00, $00, $4c, $ff, $00
    defb $fe, $00, $00, $c6, $ff, $00
    defb $fc, $00, $10, $82, $ff, $00
    defb $f8, $01, $30, $06, $ff, $00
    defb $f8, $03, $60, $04, $ff, $00
    defb $f8, $02, $60, $0c, $ff, $00
    defb $f0, $02, $20, $0e, $ff, $00
    defb $f0, $07, $20, $80, $ff, $00

mr_soft_frame3_shift4:
    defb $fe, $00, $00, $3c, $ff, $00
    defb $fe, $00, $00, $c6, $ff, $00
    defb $fe, $00, $10, $82, $ff, $00
    defb $fe, $00, $00, $c2, $ff, $00
    defb $fe, $00, $00, $72, $ff, $00
    defb $ff, $00, $00, $1e, $ff, $00
    defb $ff, $00, $80, $30, $ff, $00
    defb $ff, $00, $03, $38, $ff, $00
    defb $fe, $00, $01, $58, $ff, $00
    defb $fe, $00, $00, $dc, $ff, $00
    defb $fe, $00, $00, $d6, $ff, $00
    defb $fe, $00, $00, $52, $7f, $00
    defb $ff, $00, $00, $33, $7f, $00
    defb $ff, $00, $80, $11, $7f, $00
    defb $ff, $00, $80, $10, $7f, $00
    defb $ff, $00, $80, $38, $ff, $00
    defb $ff, $00, $00, $26, $7f, $00
    defb $ff, $00, $00, $63, $7f, $00
    defb $fe, $00, $08, $41, $7f, $00
    defb $fc, $00, $18, $83, $7f, $00
    defb $fc, $01, $30, $82, $7f, $00
    defb $fc, $01, $30, $06, $7f, $00
    defb $f8, $01, $10, $07, $7f, $00
    defb $f8, $03, $10, $c0, $7f, $00

mr_soft_frame3_shift5:
    defb $ff, $00, $00, $1e, $7f, $00
    defb $ff, $00, $00, $63, $7f, $00
    defb $ff, $00, $08, $41, $7f, $00
    defb $ff, $00, $00, $61, $7f, $00
    defb $ff, $00, $00, $39, $7f, $00
    defb $ff, $00, $80, $0f, $7f, $00
    defb $ff, $00, $c0, $18, $7f, $00
    defb $ff, $00, $81, $1c, $ff, $00
    defb $ff, $00, $00, $2c, $ff, $00
    defb $ff, $00, $00, $6e, $7f, $00
    defb $ff, $00, $00, $6b, $7f, $00
    defb $ff, $00, $00, $29, $3f, $00
    defb $ff, $00, $80, $19, $3f, $80
    defb $ff, $00, $c0, $08, $3f, $80
    defb $ff, $00, $c0, $08, $3f, $00
    defb $ff, $00, $c0, $1c, $7f, $00
    defb $ff, $00, $80, $13, $3f, $00
    defb $ff, $00, $80, $31, $3f, $80
    defb $ff, $00, $04, $20, $3f, $80
    defb $fe, $00, $0c, $41, $3f, $80
    defb $fe, $00, $18, $c1, $3f, $00
    defb $fe, $00, $18, $83, $3f, $00
    defb $fc, $00, $08, $83, $3f, $80
    defb $fc, $01, $08, $e0, $3f, $00

mr_soft_frame3_shift6:
    defb $ff, $00, $80, $0f, $3f, $00
    defb $ff, $00, $80, $31, $3f, $80
    defb $ff, $00, $84, $20, $3f, $80
    defb $ff, $00, $80, $30, $3f, $80
    defb $ff, $00, $80, $1c, $3f, $80
    defb $ff, $00, $c0, $07, $3f, $80
    defb $ff, $00, $e0, $0c, $3f, $00
    defb $ff, $00, $c0, $0e, $ff, $00
    defb $ff, $00, $80, $16, $7f, $00
    defb $ff, $00, $80, $37, $3f, $00
    defb $ff, $00, $80, $35, $3f, $80
    defb $ff, $00, $80, $14, $1f, $80
    defb $ff, $00, $c0, $0c, $1f, $c0
    defb $ff, $00, $e0, $04, $1f, $40
    defb $ff, $00, $e0, $04, $1f, $00
    defb $ff, $00, $e0, $0e, $3f, $00
    defb $ff, $00, $c0, $09, $1f, $80
    defb $ff, $00, $c0, $18, $1f, $c0
    defb $ff, $00, $82, $10, $1f, $40
    defb $ff, $00, $06, $20, $1f, $c0
    defb $ff, $00, $0c, $60, $1f, $80
    defb $ff, $00, $0c, $41, $1f, $80
    defb $fe, $00, $04, $41, $1f, $c0
    defb $fe, $00, $04, $f0, $1f, $00

mr_soft_frame3_shift7:
    defb $ff, $00, $c0, $07, $1f, $80
    defb $ff, $00, $c0, $18, $1f, $c0
    defb $ff, $00, $c2, $10, $1f, $40
    defb $ff, $00, $c0, $18, $1f, $40
    defb $ff, $00, $c0, $0e, $1f, $40
    defb $ff, $00, $e0, $03, $1f, $c0
    defb $ff, $00, $f0, $06, $1f, $00
    defb $ff, $00, $e0, $07, $7f, $00
    defb $ff, $00, $c0, $0b, $3f, $00
    defb $ff, $00, $c0, $1b, $1f, $80
    defb $ff, $00, $c0, $1a, $1f, $c0
    defb $ff, $00, $c0, $0a, $0f, $40
    defb $ff, $00, $e0, $06, $0f, $60
    defb $ff, $00, $f0, $02, $0f, $20
    defb $ff, $00, $f0, $02, $0f, $00
    defb $ff, $00, $f0, $07, $1f, $00
    defb $ff, $00, $e0, $04, $0f, $c0
    defb $ff, $00, $e0, $0c, $0f, $60
    defb $ff, $00, $c1, $08, $0f, $20
    defb $ff, $00, $83, $10, $0f, $60
    defb $ff, $00, $86, $30, $0f, $40
    defb $ff, $00, $86, $20, $0f, $c0
    defb $ff, $00, $02, $20, $0f, $e0
    defb $ff, $00, $02, $78, $0f, $00

mr_soft_frame4_shift0:
    defb $e0, $03, $0f, $80, $ff, $00
    defb $e0, $0c, $0f, $e0, $ff, $00
    defb $e0, $08, $0f, $20, $ff, $00
    defb $e3, $08, $8f, $20, $ff, $00
    defb $e1, $08, $87, $20, $ff, $00
    defb $e1, $0c, $07, $30, $ff, $00
    defb $e0, $04, $07, $70, $ff, $00
    defb $f0, $07, $07, $c0, $ff, $00
    defb $f0, $03, $1f, $80, $ff, $00
    defb $f8, $03, $1f, $80, $ff, $00
    defb $f0, $03, $1f, $c0, $ff, $00
    defb $f0, $05, $07, $c0, $ff, $00
    defb $e0, $05, $03, $30, $ff, $00
    defb $e0, $0d, $03, $18, $ff, $00
    defb $e0, $09, $03, $00, $ff, $00
    defb $e0, $01, $3f, $80, $ff, $00
    defb $f8, $03, $1f, $80, $ff, $00
    defb $f8, $02, $0f, $40, $ff, $00
    defb $f8, $02, $07, $60, $ff, $00
    defb $f0, $02, $03, $30, $ff, $00
    defb $c0, $06, $83, $18, $ff, $00
    defb $80, $1c, $c0, $08, $ff, $00
    defb $01, $30, $e0, $0e, $ff, $00
    defb $03, $78, $e0, $04, $ff, $00

mr_soft_frame4_shift1:
    defb $f0, $01, $07, $c0, $ff, $00
    defb $f0, $06, $07, $70, $ff, $00
    defb $f0, $04, $07, $10, $ff, $00
    defb $f1, $04, $c7, $10, $ff, $00
    defb $f0, $04, $c3, $10, $ff, $00
    defb $f0, $06, $83, $18, $ff, $00
    defb $f0, $02, $03, $38, $ff, $00
    defb $f8, $03, $03, $e0, $ff, $00
    defb $f8, $01, $0f, $c0, $ff, $00
    defb $fc, $01, $0f, $c0, $ff, $00
    defb $f8, $01, $0f, $e0, $ff, $00
    defb $f8, $02, $03, $e0, $ff, $00
    defb $f0, $02, $01, $98, $ff, $00
    defb $f0, $06, $01, $8c, $ff, $00
    defb $f0, $04, $01, $80, $ff, $00
    defb $f0, $00, $1f, $c0, $ff, $00
    defb $fc, $01, $0f, $c0, $ff, $00
    defb $fc, $01, $07, $20, $ff, $00
    defb $fc, $01, $03, $30, $ff, $00
    defb $f8, $01, $01, $18, $ff, $00
    defb $e0, $03, $41, $0c, $ff, $00
    defb $c0, $0e, $60, $04, $7f, $00
    defb $80, $18, $f0, $07, $7f, $00
    defb $81, $3c, $f0, $02, $7f, $00

mr_soft_frame4_shift2:
    defb $f8, $00, $03, $e0, $ff, $00
    defb $f8, $03, $03, $38, $ff, $00
    defb $f8, $02, $03, $08, $ff, $00
    defb $f8, $02, $e3, $08, $ff, $00
    defb $f8, $02, $61, $08, $ff, $00
    defb $f8, $03, $41, $0c, $ff, $00
    defb $f8, $01, $01, $1c, $ff, $00
    defb $fc, $01, $01, $f0, $ff, $00
    defb $fc, $00, $07, $e0, $ff, $00
    defb $fe, $00, $07, $e0, $ff, $00
    defb $fc, $00, $07, $f0, $ff, $00
    defb $fc, $01, $01, $70, $ff, $00
    defb $f8, $01, $00, $4c, $ff, $00
    defb $f8, $03, $00, $46, $ff, $00
    defb $f8, $02, $00, $40, $ff, $00
    defb $f8, $00, $0f, $60, $ff, $00
    defb $fe, $00, $07, $e0, $ff, $00
    defb $fe, $00, $03, $90, $ff, $00
    defb $fe, $00, $01, $98, $ff, $00
    defb $fc, $00, $00, $8c, $ff, $00
    defb $f0, $01, $20, $86, $ff, $00
    defb $e0, $07, $30, $02, $3f, $00
    defb $c0, $0c, $78, $03, $3f, $80
    defb $c0, $1e, $f8, $01, $3f, $00

mr_soft_frame4_shift3:
    defb $fc, $00, $01, $70, $ff, $00
    defb $fc, $01, $01, $9c, $ff, $00
    defb $fc, $01, $01, $04, $ff, $00
    defb $fc, $01, $71, $04, $ff, $00
    defb $fc, $01, $30, $04, $ff, $00
    defb $fc, $01, $20, $86, $ff, $00
    defb $fc, $00, $00, $8e, $ff, $00
    defb $fe, $00, $00, $f8, $ff, $00
    defb $fe, $00, $03, $70, $ff, $00
    defb $ff, $00, $03, $70, $ff, $00
    defb $fe, $00, $03, $78, $ff, $00
    defb $fe, $00, $00, $b8, $ff, $00
    defb $fc, $00, $00, $a6, $7f, $00
    defb $fc, $01, $00, $a3, $7f, $00
    defb $fc, $01, $00, $20, $7f, $00
    defb $fc, $00, $07, $30, $ff, $00
    defb $ff, $00, $03, $70, $ff, $00
    defb $ff, $00, $01, $48, $ff, $00
    defb $ff, $00, $00, $4c, $ff, $00
    defb $fe, $00, $00, $46, $7f, $00
    defb $f8, $00, $10, $c3, $7f, $00
    defb $f0, $03, $18, $81, $1f, $00
    defb $e0, $06, $3c, $01, $1f, $c0
    defb $e0, $0f, $7c, $00, $1f, $80

mr_soft_frame4_shift4:
    defb $fe, $00, $00, $38, $ff, $00
    defb $fe, $00, $00, $ce, $ff, $00
    defb $fe, $00, $00, $82, $ff, $00
    defb $fe, $00, $38, $82, $ff, $00
    defb $fe, $00, $18, $82, $7f, $00
    defb $fe, $00, $10, $c3, $7f, $00
    defb $fe, $00, $00, $47, $7f, $00
    defb $ff, $00, $00, $7c, $7f, $00
    defb $ff, $00, $01, $38, $ff, $00
    defb $ff, $00, $81, $38, $ff, $00
    defb $ff, $00, $01, $3c, $ff, $00
    defb $ff, $00, $00, $5c, $7f, $00
    defb $fe, $00, $00, $53, $3f, $00
    defb $fe, $00, $00, $d1, $3f, $80
    defb $fe, $00, $00, $90, $3f, $00
    defb $fe, $00, $03, $18, $ff, $00
    defb $ff, $00, $81, $38, $ff, $00
    defb $ff, $00, $80, $24, $ff, $00
    defb $ff, $00, $80, $26, $7f, $00
    defb $ff, $00, $00, $23, $3f, $00
    defb $fc, $00, $08, $61, $3f, $80
    defb $f8, $01, $0c, $c0, $0f, $80
    defb $f0, $03, $1e, $00, $0f, $e0
    defb $f0, $07, $3e, $80, $0f, $40

mr_soft_frame4_shift5:
    defb $ff, $00, $00, $1c, $7f, $00
    defb $ff, $00, $00, $67, $7f, $00
    defb $ff, $00, $00, $41, $7f, $00
    defb $ff, $00, $1c, $41, $7f, $00
    defb $ff, $00, $0c, $41, $3f, $00
    defb $ff, $00, $08, $61, $3f, $80
    defb $ff, $00, $00, $23, $3f, $80
    defb $ff, $00, $80, $3e, $3f, $00
    defb $ff, $00, $80, $1c, $ff, $00
    defb $ff, $00, $c0, $1c, $ff, $00
    defb $ff, $00, $80, $1e, $ff, $00
    defb $ff, $00, $80, $2e, $3f, $00
    defb $ff, $00, $00, $29, $1f, $80
    defb $ff, $00, $00, $68, $1f, $c0
    defb $ff, $00, $00, $48, $1f, $00
    defb $ff, $00, $01, $0c, $ff, $00
    defb $ff, $00, $c0, $1c, $ff, $00
    defb $ff, $00, $c0, $12, $7f, $00
    defb $ff, $00, $c0, $13, $3f, $00
    defb $ff, $00, $80, $11, $1f, $80
    defb $fe, $00, $04, $30, $1f, $c0
    defb $fc, $00, $06, $e0, $07, $40
    defb $f8, $01, $0f, $80, $07, $70
    defb $f8, $03, $1f, $c0, $07, $20

mr_soft_frame4_shift6:
    defb $ff, $00, $80, $0e, $3f, $00
    defb $ff, $00, $80, $33, $3f, $80
    defb $ff, $00, $80, $20, $3f, $80
    defb $ff, $00, $8e, $20, $3f, $80
    defb $ff, $00, $86, $20, $1f, $80
    defb $ff, $00, $84, $30, $1f, $c0
    defb $ff, $00, $80, $11, $1f, $c0
    defb $ff, $00, $c0, $1f, $1f, $00
    defb $ff, $00, $c0, $0e, $7f, $00
    defb $ff, $00, $e0, $0e, $7f, $00
    defb $ff, $00, $c0, $0f, $7f, $00
    defb $ff, $00, $c0, $17, $1f, $00
    defb $ff, $00, $80, $14, $0f, $c0
    defb $ff, $00, $80, $34, $0f, $60
    defb $ff, $00, $80, $24, $0f, $00
    defb $ff, $00, $80, $06, $ff, $00
    defb $ff, $00, $e0, $0e, $7f, $00
    defb $ff, $00, $e0, $09, $3f, $00
    defb $ff, $00, $e0, $09, $1f, $80
    defb $ff, $00, $c0, $08, $0f, $c0
    defb $ff, $00, $02, $18, $0f, $60
    defb $fe, $00, $03, $70, $03, $20
    defb $fc, $00, $07, $c0, $83, $38
    defb $fc, $01, $0f, $e0, $83, $10

mr_soft_frame4_shift7:
    defb $ff, $00, $c0, $07, $1f, $00
    defb $ff, $00, $c0, $19, $1f, $c0
    defb $ff, $00, $c0, $10, $1f, $40
    defb $ff, $00, $c7, $10, $1f, $40
    defb $ff, $00, $c3, $10, $0f, $40
    defb $ff, $00, $c2, $18, $0f, $60
    defb $ff, $00, $c0, $08, $0f, $e0
    defb $ff, $00, $e0, $0f, $0f, $80
    defb $ff, $00, $e0, $07, $3f, $00
    defb $ff, $00, $f0, $07, $3f, $00
    defb $ff, $00, $e0, $07, $3f, $80
    defb $ff, $00, $e0, $0b, $0f, $80
    defb $ff, $00, $c0, $0a, $07, $60
    defb $ff, $00, $c0, $1a, $07, $30
    defb $ff, $00, $c0, $12, $07, $00
    defb $ff, $00, $c0, $03, $7f, $00
    defb $ff, $00, $f0, $07, $3f, $00
    defb $ff, $00, $f0, $04, $1f, $80
    defb $ff, $00, $f0, $04, $0f, $c0
    defb $ff, $00, $e0, $04, $07, $60
    defb $ff, $00, $81, $0c, $07, $30
    defb $ff, $00, $01, $38, $81, $10
    defb $fe, $00, $03, $60, $c1, $1c
    defb $fe, $00, $07, $f0, $c1, $08

mr_soft_frames:
    defw mr_soft_frame0_shift0
    defw mr_soft_frame1_shift0
    defw mr_soft_frame2_shift0
    defw mr_soft_frame3_shift0
    defw mr_soft_frame4_shift0
mr_soft_frame_count: equ 5

mr_soft_frame0_shifts:
    defw mr_soft_frame0_shift0
    defw mr_soft_frame0_shift1
    defw mr_soft_frame0_shift2
    defw mr_soft_frame0_shift3
    defw mr_soft_frame0_shift4
    defw mr_soft_frame0_shift5
    defw mr_soft_frame0_shift6
    defw mr_soft_frame0_shift7
mr_soft_frame1_shifts:
    defw mr_soft_frame1_shift0
    defw mr_soft_frame1_shift1
    defw mr_soft_frame1_shift2
    defw mr_soft_frame1_shift3
    defw mr_soft_frame1_shift4
    defw mr_soft_frame1_shift5
    defw mr_soft_frame1_shift6
    defw mr_soft_frame1_shift7
mr_soft_frame2_shifts:
    defw mr_soft_frame2_shift0
    defw mr_soft_frame2_shift1
    defw mr_soft_frame2_shift2
    defw mr_soft_frame2_shift3
    defw mr_soft_frame2_shift4
    defw mr_soft_frame2_shift5
    defw mr_soft_frame2_shift6
    defw mr_soft_frame2_shift7
mr_soft_frame3_shifts:
    defw mr_soft_frame3_shift0
    defw mr_soft_frame3_shift1
    defw mr_soft_frame3_shift2
    defw mr_soft_frame3_shift3
    defw mr_soft_frame3_shift4
    defw mr_soft_frame3_shift5
    defw mr_soft_frame3_shift6
    defw mr_soft_frame3_shift7
mr_soft_frame4_shifts:
    defw mr_soft_frame4_shift0
    defw mr_soft_frame4_shift1
    defw mr_soft_frame4_shift2
    defw mr_soft_frame4_shift3
    defw mr_soft_frame4_shift4
    defw mr_soft_frame4_shift5
    defw mr_soft_frame4_shift6
    defw mr_soft_frame4_shift7

mr_soft_attr:
    defb $47, $47
    defb $47, $47
    defb $47, $47