; Software Sprite Export
; Size: 16×24 (2x3 chars)
; Frames: 5
; Pre-shifts: 8 (0-7 pixels)
; Mask: Interleaved (sprite-mask pairs)

mr_soft_frame0_shift0:
; Column 0
    defb $f8, $07
    defb $f3, $0c
    defb $f7, $08
    defb $f7, $08
    defb $f7, $08
    defb $f7, $08
    defb $f3, $0c
    defb $f8, $07
    defb $fc, $03
    defb $fc, $03
    defb $fc, $03
    defb $f8, $07
    defb $f2, $0d
    defb $f6, $09
    defb $fe, $01
    defb $fe, $01
    defb $fe, $01
    defb $fc, $03
    defb $fd, $02
    defb $fb, $04
    defb $f3, $0c
    defb $ef, $10
    defb $f7, $08
    defb $fb, $04
; Column 1
    defb $3f, $c0
    defb $9f, $60
    defb $df, $20
    defb $df, $20
    defb $df, $20
    defb $df, $20
    defb $9f, $60
    defb $3f, $c0
    defb $7f, $80
    defb $7f, $80
    defb $3f, $c0
    defb $df, $20
    defb $cf, $30
    defb $ef, $10
    defb $ff, $00
    defb $ff, $00
    defb $ff, $00
    defb $7f, $80
    defb $bf, $40
    defb $df, $20
    defb $ef, $10
    defb $f7, $08
    defb $f9, $06
    defb $fb, $04

mr_soft_frame0_shift1:
; Column 0
    defb $fc, $03, $7f, $80
    defb $f9, $06, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fc, $03, $7f, $80
    defb $f9, $06, $7f, $80
    defb $fb, $04, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fd, $02, $ff, $00
    defb $f9, $06, $ff, $00
    defb $f7, $08, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fd, $02, $ff, $00
; Column 1
    defb $9f, $60, $ff, $00
    defb $cf, $30, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $cf, $30, $ff, $00
    defb $9f, $60, $ff, $00
    defb $bf, $40, $ff, $00
    defb $bf, $40, $ff, $00
    defb $9f, $60, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f7, $08, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $bf, $40, $ff, $00
    defb $df, $20, $ff, $00
    defb $ef, $10, $ff, $00
    defb $f7, $08, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00

mr_soft_frame0_shift2:
; Column 0
    defb $fe, $01, $3f, $c0
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $fe, $01, $3f, $c0
    defb $fc, $03, $bf, $40
    defb $fd, $02, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fe, $01, $ff, $00
; Column 1
    defb $cf, $30, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $e7, $18, $ff, $00
    defb $cf, $30, $ff, $00
    defb $df, $20, $ff, $00
    defb $df, $20, $ff, $00
    defb $cf, $30, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $df, $20, $ff, $00
    defb $ef, $10, $ff, $00
    defb $f7, $08, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00

mr_soft_frame0_shift3:
; Column 0
    defb $ff, $00, $1f, $e0
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $1f, $e0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $ff, $00, $1f, $e0
    defb $fe, $01, $5f, $a0
    defb $fe, $01, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fd, $02, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $7f, $80
; Column 1
    defb $e7, $18, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $e7, $18, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fd, $02, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ef, $10, $ff, $00
    defb $f7, $08, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80

mr_soft_frame0_shift4:
; Column 0
    defb $ff, $00, $8f, $70
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $8f, $70
    defb $ff, $00, $cf, $30
    defb $ff, $00, $cf, $30
    defb $ff, $00, $cf, $30
    defb $ff, $00, $8f, $70
    defb $ff, $00, $2f, $d0
    defb $ff, $00, $6f, $90
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $fe, $01, $ff, $00
    defb $ff, $00, $7f, $80
    defb $ff, $00, $bf, $40
; Column 1
    defb $f3, $0c, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $f9, $06, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $f7, $08, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $7f, $80
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40

mr_soft_frame0_shift5:
; Column 0
    defb $ff, $00, $c7, $38
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $9f, $60
    defb $ff, $00, $c7, $38
    defb $ff, $00, $e7, $18
    defb $ff, $00, $e7, $18
    defb $ff, $00, $e7, $18
    defb $ff, $00, $c7, $38
    defb $ff, $00, $97, $68
    defb $ff, $00, $b7, $48
    defb $ff, $00, $f7, $08
    defb $ff, $00, $f7, $08
    defb $ff, $00, $f7, $08
    defb $ff, $00, $e7, $18
    defb $ff, $00, $ef, $10
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $ff, $00, $7f, $80
    defb $ff, $00, $bf, $40
    defb $ff, $00, $df, $20
; Column 1
    defb $f9, $06, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fc, $03, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $7f, $80
    defb $ff, $00, $bf, $40
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20

mr_soft_frame0_shift6:
; Column 0
    defb $ff, $00, $e3, $1c
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $cf, $30
    defb $ff, $00, $e3, $1c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $e3, $1c
    defb $ff, $00, $cb, $34
    defb $ff, $00, $db, $24
    defb $ff, $00, $fb, $04
    defb $ff, $00, $fb, $04
    defb $ff, $00, $fb, $04
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f7, $08
    defb $ff, $00, $ef, $10
    defb $ff, $00, $cf, $30
    defb $ff, $00, $bf, $40
    defb $ff, $00, $df, $20
    defb $ff, $00, $ef, $10
; Column 1
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $7f, $80
    defb $ff, $00, $bf, $40
    defb $ff, $00, $df, $20
    defb $ff, $00, $e7, $18
    defb $ff, $00, $ef, $10

mr_soft_frame0_shift7:
; Column 0
    defb $ff, $00, $f1, $0e
    defb $ff, $00, $e7, $18
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $e7, $18
    defb $ff, $00, $f1, $0e
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f1, $0e
    defb $ff, $00, $e5, $1a
    defb $ff, $00, $ed, $12
    defb $ff, $00, $fd, $02
    defb $ff, $00, $fd, $02
    defb $ff, $00, $fd, $02
    defb $ff, $00, $f9, $06
    defb $ff, $00, $fb, $04
    defb $ff, $00, $f7, $08
    defb $ff, $00, $e7, $18
    defb $ff, $00, $df, $20
    defb $ff, $00, $ef, $10
    defb $ff, $00, $f7, $08
; Column 1
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $bf, $40
    defb $ff, $00, $9f, $60
    defb $ff, $00, $df, $20
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $7f, $80
    defb $ff, $00, $bf, $40
    defb $ff, $00, $df, $20
    defb $ff, $00, $ef, $10
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f7, $08

mr_soft_frame1_shift0:
; Column 0
    defb $ff, $00
    defb $ff, $00
    defb $f8, $07
    defb $f3, $0c
    defb $f7, $08
    defb $f7, $08
    defb $f7, $08
    defb $f3, $0c
    defb $f9, $06
    defb $fc, $03
    defb $fc, $03
    defb $f8, $07
    defb $f2, $0d
    defb $ce, $31
    defb $de, $21
    defb $fe, $01
    defb $fe, $01
    defb $fc, $03
    defb $fd, $02
    defb $f9, $06
    defb $e3, $1c
    defb $8f, $70
    defb $bf, $40
    defb $9f, $60
; Column 1
    defb $ff, $00
    defb $ff, $00
    defb $1f, $e0
    defb $df, $20
    defb $df, $20
    defb $df, $20
    defb $df, $20
    defb $cf, $30
    defb $cf, $30
    defb $3f, $c0
    defb $7f, $80
    defb $7f, $80
    defb $bf, $40
    defb $9f, $60
    defb $cf, $30
    defb $e7, $18
    defb $ff, $00
    defb $7f, $80
    defb $3f, $c0
    defb $8f, $70
    defb $ef, $10
    defb $cf, $30
    defb $cf, $30
    defb $e7, $18

mr_soft_frame1_shift1:
; Column 0
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fc, $03, $7f, $80
    defb $f9, $06, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fc, $03, $7f, $80
    defb $f9, $06, $7f, $80
    defb $e7, $18, $7f, $80
    defb $ef, $10, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fc, $03, $ff, $00
    defb $f1, $0e, $ff, $00
    defb $c7, $38, $ff, $00
    defb $df, $20, $ff, $00
    defb $cf, $30, $ff, $00
; Column 1
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $8f, $70, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $e7, $18, $ff, $00
    defb $9f, $60, $ff, $00
    defb $bf, $40, $ff, $00
    defb $bf, $40, $ff, $00
    defb $df, $20, $ff, $00
    defb $cf, $30, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $ff, $00, $ff, $00
    defb $bf, $40, $ff, $00
    defb $9f, $60, $ff, $00
    defb $c7, $38, $ff, $00
    defb $f7, $08, $ff, $00
    defb $e7, $18, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f3, $0c, $ff, $00

mr_soft_frame1_shift2:
; Column 0
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fe, $01, $3f, $c0
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $fe, $01, $3f, $c0
    defb $fc, $03, $bf, $40
    defb $f3, $0c, $bf, $40
    defb $f7, $08, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $f8, $07, $ff, $00
    defb $e3, $1c, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
; Column 1
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $c7, $38, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $cf, $30, $ff, $00
    defb $df, $20, $ff, $00
    defb $df, $20, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f9, $06, $ff, $00
    defb $ff, $00, $ff, $00
    defb $df, $20, $ff, $00
    defb $cf, $30, $ff, $00
    defb $e3, $1c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f9, $06, $ff, $00

mr_soft_frame1_shift3:
; Column 0
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $1f, $e0
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $ff, $00, $1f, $e0
    defb $fe, $01, $5f, $a0
    defb $f9, $06, $df, $20
    defb $fb, $04, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $fc, $03, $7f, $80
    defb $f1, $0e, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
; Column 1
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $e3, $1c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $f9, $06, $ff, $00
    defb $e7, $18, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f1, $0e, $ff, $00
    defb $fd, $02, $ff, $00
    defb $f9, $06, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $ff, $00

mr_soft_frame1_shift4:
; Column 0
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $8f, $70
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $cf, $30
    defb $ff, $00, $cf, $30
    defb $ff, $00, $8f, $70
    defb $ff, $00, $2f, $d0
    defb $fc, $03, $ef, $10
    defb $fd, $02, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $fe, $01, $3f, $c0
    defb $f8, $07, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
; Column 1
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $f1, $0e, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fc, $03, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f8, $07, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80

mr_soft_frame1_shift5:
; Column 0
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $c7, $38
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $9f, $60
    defb $ff, $00, $cf, $30
    defb $ff, $00, $e7, $18
    defb $ff, $00, $e7, $18
    defb $ff, $00, $c7, $38
    defb $ff, $00, $97, $68
    defb $fe, $01, $77, $88
    defb $fe, $01, $f7, $08
    defb $ff, $00, $f7, $08
    defb $ff, $00, $f7, $08
    defb $ff, $00, $e7, $18
    defb $ff, $00, $ef, $10
    defb $ff, $00, $cf, $30
    defb $ff, $00, $1f, $e0
    defb $fc, $03, $7f, $80
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
; Column 1
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $f8, $07, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $f9, $06, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0

mr_soft_frame1_shift6:
; Column 0
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $e3, $1c
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $cf, $30
    defb $ff, $00, $e7, $18
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $e3, $1c
    defb $ff, $00, $cb, $34
    defb $ff, $00, $3b, $c4
    defb $ff, $00, $7b, $84
    defb $ff, $00, $fb, $04
    defb $ff, $00, $fb, $04
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f7, $08
    defb $ff, $00, $e7, $18
    defb $ff, $00, $8f, $70
    defb $fe, $01, $3f, $c0
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
; Column 1
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fc, $03, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $9f, $60

mr_soft_frame1_shift7:
; Column 0
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $f1, $0e
    defb $ff, $00, $e7, $18
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $e7, $18
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f1, $0e
    defb $ff, $00, $e5, $1a
    defb $ff, $00, $9d, $62
    defb $ff, $00, $bd, $42
    defb $ff, $00, $fd, $02
    defb $ff, $00, $fd, $02
    defb $ff, $00, $f9, $06
    defb $ff, $00, $fb, $04
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $c7, $38
    defb $ff, $00, $1f, $e0
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
; Column 1
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fe, $01, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $cf, $30
    defb $ff, $00, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $1f, $e0
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $ff, $00, $cf, $30

mr_soft_frame2_shift0:
; Column 0
    defb $fc, $03
    defb $f9, $06
    defb $fb, $04
    defb $f7, $08
    defb $f7, $08
    defb $f7, $08
    defb $f1, $0e
    defb $fc, $03
    defb $fc, $03
    defb $fc, $03
    defb $fc, $03
    defb $fc, $03
    defb $fa, $05
    defb $fa, $05
    defb $fa, $05
    defb $fe, $01
    defb $fe, $01
    defb $fe, $01
    defb $fe, $01
    defb $fe, $01
    defb $f0, $0f
    defb $e6, $19
    defb $ee, $11
    defb $fe, $01
; Column 1
    defb $3f, $c0
    defb $bf, $40
    defb $df, $20
    defb $df, $20
    defb $df, $20
    defb $df, $20
    defb $bf, $40
    defb $3f, $c0
    defb $ff, $00
    defb $7f, $80
    defb $7f, $80
    defb $7f, $80
    defb $3f, $c0
    defb $bf, $40
    defb $bf, $40
    defb $7f, $80
    defb $7f, $80
    defb $bf, $40
    defb $9f, $60
    defb $7f, $80
    defb $ff, $00
    defb $ff, $00
    defb $ff, $00
    defb $3f, $c0

mr_soft_frame2_shift1:
; Column 0
    defb $fe, $01, $7f, $80
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f8, $07, $ff, $00
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fd, $02, $7f, $80
    defb $fd, $02, $7f, $80
    defb $fd, $02, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $f8, $07, $7f, $80
    defb $f3, $0c, $7f, $80
    defb $f7, $08, $7f, $80
    defb $ff, $00, $7f, $80
; Column 1
    defb $9f, $60, $ff, $00
    defb $df, $20, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $df, $20, $ff, $00
    defb $9f, $60, $ff, $00
    defb $ff, $00, $ff, $00
    defb $bf, $40, $ff, $00
    defb $bf, $40, $ff, $00
    defb $bf, $40, $ff, $00
    defb $9f, $60, $ff, $00
    defb $df, $20, $ff, $00
    defb $df, $20, $ff, $00
    defb $bf, $40, $ff, $00
    defb $bf, $40, $ff, $00
    defb $df, $20, $ff, $00
    defb $cf, $30, $ff, $00
    defb $bf, $40, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $9f, $60, $ff, $00

mr_soft_frame2_shift2:
; Column 0
    defb $ff, $00, $3f, $c0
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $fe, $01, $bf, $40
    defb $fe, $01, $bf, $40
    defb $fe, $01, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $fc, $03, $3f, $c0
    defb $f9, $06, $bf, $40
    defb $fb, $04, $bf, $40
    defb $ff, $00, $bf, $40
; Column 1
    defb $cf, $30, $ff, $00
    defb $ef, $10, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $ef, $10, $ff, $00
    defb $cf, $30, $ff, $00
    defb $ff, $00, $ff, $00
    defb $df, $20, $ff, $00
    defb $df, $20, $ff, $00
    defb $df, $20, $ff, $00
    defb $cf, $30, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $df, $20, $ff, $00
    defb $df, $20, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $df, $20, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $cf, $30, $ff, $00

mr_soft_frame2_shift3:
; Column 0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $3f, $c0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $ff, $00, $5f, $a0
    defb $ff, $00, $5f, $a0
    defb $ff, $00, $5f, $a0
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $fe, $01, $1f, $e0
    defb $fc, $03, $df, $20
    defb $fd, $02, $df, $20
    defb $ff, $00, $df, $20
; Column 1
    defb $e7, $18, $ff, $00
    defb $f7, $08, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f7, $08, $ff, $00
    defb $e7, $18, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $e7, $18, $ff, $00

mr_soft_frame2_shift4:
; Column 0
    defb $ff, $00, $cf, $30
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $1f, $e0
    defb $ff, $00, $cf, $30
    defb $ff, $00, $cf, $30
    defb $ff, $00, $cf, $30
    defb $ff, $00, $cf, $30
    defb $ff, $00, $cf, $30
    defb $ff, $00, $af, $50
    defb $ff, $00, $af, $50
    defb $ff, $00, $af, $50
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $0f, $f0
    defb $fe, $01, $6f, $90
    defb $fe, $01, $ef, $10
    defb $ff, $00, $ef, $10
; Column 1
    defb $f3, $0c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $ff, $00, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $f7, $08, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $f3, $0c, $ff, $00

mr_soft_frame2_shift5:
; Column 0
    defb $ff, $00, $e7, $18
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $8f, $70
    defb $ff, $00, $e7, $18
    defb $ff, $00, $e7, $18
    defb $ff, $00, $e7, $18
    defb $ff, $00, $e7, $18
    defb $ff, $00, $e7, $18
    defb $ff, $00, $d7, $28
    defb $ff, $00, $d7, $28
    defb $ff, $00, $d7, $28
    defb $ff, $00, $f7, $08
    defb $ff, $00, $f7, $08
    defb $ff, $00, $f7, $08
    defb $ff, $00, $f7, $08
    defb $ff, $00, $f7, $08
    defb $ff, $00, $87, $78
    defb $ff, $00, $37, $c8
    defb $ff, $00, $77, $88
    defb $ff, $00, $f7, $08
; Column 1
    defb $f9, $06, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fd, $02, $ff, $00
    defb $f9, $06, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fb, $04, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $f9, $06, $ff, $00

mr_soft_frame2_shift6:
; Column 0
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $e7, $18
    defb $ff, $00, $ef, $10
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $c7, $38
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $eb, $14
    defb $ff, $00, $eb, $14
    defb $ff, $00, $eb, $14
    defb $ff, $00, $fb, $04
    defb $ff, $00, $fb, $04
    defb $ff, $00, $fb, $04
    defb $ff, $00, $fb, $04
    defb $ff, $00, $fb, $04
    defb $ff, $00, $c3, $3c
    defb $ff, $00, $9b, $64
    defb $ff, $00, $bb, $44
    defb $ff, $00, $fb, $04
; Column 1
    defb $fc, $03, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fc, $03, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $fd, $02, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fc, $03, $ff, $00

mr_soft_frame2_shift7:
; Column 0
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f7, $08
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $e3, $1c
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f5, $0a
    defb $ff, $00, $f5, $0a
    defb $ff, $00, $f5, $0a
    defb $ff, $00, $fd, $02
    defb $ff, $00, $fd, $02
    defb $ff, $00, $fd, $02
    defb $ff, $00, $fd, $02
    defb $ff, $00, $fd, $02
    defb $ff, $00, $e1, $1e
    defb $ff, $00, $cd, $32
    defb $ff, $00, $dd, $22
    defb $ff, $00, $fd, $02
; Column 1
    defb $fe, $01, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $ff, $00, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $fe, $01, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fe, $01, $7f, $80

mr_soft_frame3_shift0:
; Column 0
    defb $fc, $03
    defb $f3, $0c
    defb $f7, $08
    defb $f3, $0c
    defb $f8, $07
    defb $fe, $01
    defb $fc, $03
    defb $fc, $03
    defb $fa, $05
    defb $f2, $0d
    defb $f2, $0d
    defb $fa, $05
    defb $fc, $03
    defb $fe, $01
    defb $fe, $01
    defb $fc, $03
    defb $fd, $02
    defb $f9, $06
    defb $fb, $04
    defb $f7, $08
    defb $e7, $18
    defb $ef, $10
    defb $ef, $10
    defb $c3, $3c
; Column 1
    defb $3f, $c0
    defb $9f, $60
    defb $df, $20
    defb $df, $20
    defb $df, $20
    defb $1f, $e0
    defb $ff, $00
    defb $7f, $80
    defb $7f, $80
    defb $3f, $c0
    defb $9f, $60
    defb $df, $20
    defb $cf, $30
    defb $ef, $10
    defb $ff, $00
    defb $7f, $80
    defb $9f, $60
    defb $cf, $30
    defb $ef, $10
    defb $cf, $30
    defb $df, $20
    defb $9f, $60
    defb $8f, $70
    defb $ff, $00

mr_soft_frame3_shift1:
; Column 0
    defb $fe, $01, $7f, $80
    defb $f9, $06, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fd, $02, $7f, $80
    defb $f9, $06, $7f, $80
    defb $f9, $06, $7f, $80
    defb $fd, $02, $7f, $80
    defb $fe, $01, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $e1, $1e, $ff, $00
; Column 1
    defb $9f, $60, $ff, $00
    defb $cf, $30, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $8f, $70, $ff, $00
    defb $ff, $00, $ff, $00
    defb $bf, $40, $ff, $00
    defb $bf, $40, $ff, $00
    defb $9f, $60, $ff, $00
    defb $cf, $30, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f7, $08, $ff, $00
    defb $ff, $00, $ff, $00
    defb $bf, $40, $ff, $00
    defb $cf, $30, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f7, $08, $ff, $00
    defb $e7, $18, $ff, $00
    defb $ef, $10, $ff, $00
    defb $cf, $30, $ff, $00
    defb $c7, $38, $ff, $00
    defb $ff, $00, $ff, $00

mr_soft_frame3_shift2:
; Column 0
    defb $ff, $00, $3f, $c0
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $fe, $01, $bf, $40
    defb $fc, $03, $bf, $40
    defb $fc, $03, $bf, $40
    defb $fe, $01, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fd, $02, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f0, $0f, $ff, $00
; Column 1
    defb $cf, $30, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $c7, $38, $ff, $00
    defb $ff, $00, $ff, $00
    defb $df, $20, $ff, $00
    defb $df, $20, $ff, $00
    defb $cf, $30, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $ff, $00, $ff, $00
    defb $df, $20, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f7, $08, $ff, $00
    defb $e7, $18, $ff, $00
    defb $e3, $1c, $ff, $00
    defb $ff, $00, $ff, $00

mr_soft_frame3_shift3:
; Column 0
    defb $ff, $00, $9f, $60
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $1f, $e0
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $ff, $00, $5f, $a0
    defb $fe, $01, $5f, $a0
    defb $fe, $01, $5f, $a0
    defb $ff, $00, $5f, $a0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $f8, $07, $7f, $80
; Column 1
    defb $e7, $18, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $e3, $1c, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fd, $02, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ef, $10, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fd, $02, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f1, $0e, $ff, $00
    defb $ff, $00, $ff, $00

mr_soft_frame3_shift4:
; Column 0
    defb $ff, $00, $cf, $30
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $8f, $70
    defb $ff, $00, $ef, $10
    defb $ff, $00, $cf, $30
    defb $ff, $00, $cf, $30
    defb $ff, $00, $af, $50
    defb $ff, $00, $2f, $d0
    defb $ff, $00, $2f, $d0
    defb $ff, $00, $af, $50
    defb $ff, $00, $cf, $30
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fc, $03, $3f, $c0
; Column 1
    defb $f3, $0c, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $f1, $0e, $ff, $00
    defb $ff, $00, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00
    defb $f9, $06, $ff, $00
    defb $f8, $07, $ff, $00
    defb $ff, $00, $ff, $00

mr_soft_frame3_shift5:
; Column 0
    defb $ff, $00, $e7, $18
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $9f, $60
    defb $ff, $00, $c7, $38
    defb $ff, $00, $f7, $08
    defb $ff, $00, $e7, $18
    defb $ff, $00, $e7, $18
    defb $ff, $00, $d7, $28
    defb $ff, $00, $97, $68
    defb $ff, $00, $97, $68
    defb $ff, $00, $d7, $28
    defb $ff, $00, $e7, $18
    defb $ff, $00, $f7, $08
    defb $ff, $00, $f7, $08
    defb $ff, $00, $e7, $18
    defb $ff, $00, $ef, $10
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $1f, $e0
; Column 1
    defb $f9, $06, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $f8, $07, $ff, $00
    defb $ff, $00, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fc, $03, $7f, $80
    defb $ff, $00, $ff, $00

mr_soft_frame3_shift6:
; Column 0
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20
    defb $ff, $00, $cf, $30
    defb $ff, $00, $e3, $1c
    defb $ff, $00, $fb, $04
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $eb, $14
    defb $ff, $00, $cb, $34
    defb $ff, $00, $cb, $34
    defb $ff, $00, $eb, $14
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $fb, $04
    defb $ff, $00, $fb, $04
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f7, $08
    defb $ff, $00, $e7, $18
    defb $ff, $00, $ef, $10
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $0f, $f0
; Column 1
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fc, $03, $7f, $80
    defb $ff, $00, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $3f, $c0
    defb $ff, $00, $ff, $00

mr_soft_frame3_shift7:
; Column 0
    defb $ff, $00, $f9, $06
    defb $ff, $00, $e7, $18
    defb $ff, $00, $ef, $10
    defb $ff, $00, $e7, $18
    defb $ff, $00, $f1, $0e
    defb $ff, $00, $fd, $02
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f5, $0a
    defb $ff, $00, $e5, $1a
    defb $ff, $00, $e5, $1a
    defb $ff, $00, $f5, $0a
    defb $ff, $00, $f9, $06
    defb $ff, $00, $fd, $02
    defb $ff, $00, $fd, $02
    defb $ff, $00, $f9, $06
    defb $ff, $00, $fb, $04
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f7, $08
    defb $ff, $00, $ef, $10
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $87, $78
; Column 1
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $fe, $01, $3f, $c0
    defb $ff, $00, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $9f, $60
    defb $ff, $00, $df, $20
    defb $ff, $00, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $1f, $e0
    defb $ff, $00, $ff, $00

mr_soft_frame4_shift0:
; Column 0
    defb $fc, $03
    defb $f3, $0c
    defb $f7, $08
    defb $f7, $08
    defb $f7, $08
    defb $f3, $0c
    defb $fb, $04
    defb $f8, $07
    defb $fc, $03
    defb $fc, $03
    defb $fc, $03
    defb $fa, $05
    defb $fa, $05
    defb $f2, $0d
    defb $f6, $09
    defb $fe, $01
    defb $fc, $03
    defb $fd, $02
    defb $fd, $02
    defb $fd, $02
    defb $f9, $06
    defb $e3, $1c
    defb $cf, $30
    defb $87, $78
; Column 1
    defb $7f, $80
    defb $1f, $e0
    defb $df, $20
    defb $df, $20
    defb $df, $20
    defb $cf, $30
    defb $8f, $70
    defb $3f, $c0
    defb $7f, $80
    defb $7f, $80
    defb $3f, $c0
    defb $3f, $c0
    defb $cf, $30
    defb $e7, $18
    defb $ff, $00
    defb $7f, $80
    defb $7f, $80
    defb $bf, $40
    defb $9f, $60
    defb $cf, $30
    defb $e7, $18
    defb $f7, $08
    defb $f1, $0e
    defb $fb, $04

mr_soft_frame4_shift1:
; Column 0
    defb $fe, $01, $7f, $80
    defb $f9, $06, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fd, $02, $7f, $80
    defb $fd, $02, $7f, $80
    defb $f9, $06, $7f, $80
    defb $fb, $04, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fc, $03, $ff, $00
    defb $f1, $0e, $ff, $00
    defb $e7, $18, $ff, $00
    defb $c3, $3c, $ff, $00
; Column 1
    defb $bf, $40, $ff, $00
    defb $8f, $70, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $c7, $38, $ff, $00
    defb $9f, $60, $ff, $00
    defb $bf, $40, $ff, $00
    defb $bf, $40, $ff, $00
    defb $9f, $60, $ff, $00
    defb $9f, $60, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $ff, $00, $ff, $00
    defb $bf, $40, $ff, $00
    defb $bf, $40, $ff, $00
    defb $df, $20, $ff, $00
    defb $cf, $30, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f8, $07, $ff, $00
    defb $fd, $02, $ff, $00

mr_soft_frame4_shift2:
; Column 0
    defb $ff, $00, $3f, $c0
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $3f, $c0
    defb $fe, $01, $bf, $40
    defb $fe, $01, $bf, $40
    defb $fc, $03, $bf, $40
    defb $fd, $02, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $fe, $01, $7f, $80
    defb $f8, $07, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $e1, $1e, $ff, $00
; Column 1
    defb $df, $20, $ff, $00
    defb $c7, $38, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $e3, $1c, $ff, $00
    defb $cf, $30, $ff, $00
    defb $df, $20, $ff, $00
    defb $df, $20, $ff, $00
    defb $cf, $30, $ff, $00
    defb $cf, $30, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f9, $06, $ff, $00
    defb $ff, $00, $ff, $00
    defb $df, $20, $ff, $00
    defb $df, $20, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $7f, $80
    defb $fe, $01, $ff, $00

mr_soft_frame4_shift3:
; Column 0
    defb $ff, $00, $9f, $60
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $1f, $e0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $ff, $00, $9f, $60
    defb $ff, $00, $5f, $a0
    defb $ff, $00, $5f, $a0
    defb $fe, $01, $5f, $a0
    defb $fe, $01, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $3f, $c0
    defb $fc, $03, $7f, $80
    defb $f9, $06, $ff, $00
    defb $f0, $0f, $ff, $00
; Column 1
    defb $ef, $10, $ff, $00
    defb $e3, $1c, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $f1, $0e, $ff, $00
    defb $e7, $18, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $e7, $18, $ff, $00
    defb $e7, $18, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $ff, $00
    defb $ff, $00, $ff, $00
    defb $ef, $10, $ff, $00
    defb $ef, $10, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $3f, $c0
    defb $ff, $00, $7f, $80

mr_soft_frame4_shift4:
; Column 0
    defb $ff, $00, $cf, $30
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $8f, $70
    defb $ff, $00, $cf, $30
    defb $ff, $00, $cf, $30
    defb $ff, $00, $cf, $30
    defb $ff, $00, $af, $50
    defb $ff, $00, $af, $50
    defb $ff, $00, $2f, $d0
    defb $ff, $00, $6f, $90
    defb $ff, $00, $ef, $10
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $9f, $60
    defb $fe, $01, $3f, $c0
    defb $fc, $03, $ff, $00
    defb $f8, $07, $7f, $80
; Column 1
    defb $f7, $08, $ff, $00
    defb $f1, $0e, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $f8, $07, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $f3, $0c, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $ff, $00
    defb $f7, $08, $ff, $00
    defb $f7, $08, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $1f, $e0
    defb $ff, $00, $bf, $40

mr_soft_frame4_shift5:
; Column 0
    defb $ff, $00, $e7, $18
    defb $ff, $00, $9f, $60
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $9f, $60
    defb $ff, $00, $df, $20
    defb $ff, $00, $c7, $38
    defb $ff, $00, $e7, $18
    defb $ff, $00, $e7, $18
    defb $ff, $00, $e7, $18
    defb $ff, $00, $d7, $28
    defb $ff, $00, $d7, $28
    defb $ff, $00, $97, $68
    defb $ff, $00, $b7, $48
    defb $ff, $00, $f7, $08
    defb $ff, $00, $e7, $18
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $cf, $30
    defb $ff, $00, $1f, $e0
    defb $fe, $01, $7f, $80
    defb $fc, $03, $3f, $c0
; Column 1
    defb $fb, $04, $ff, $00
    defb $f8, $07, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $fc, $03, $7f, $80
    defb $f9, $06, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $f9, $06, $ff, $00
    defb $f9, $06, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fb, $04, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $8f, $70
    defb $ff, $00, $df, $20

mr_soft_frame4_shift6:
; Column 0
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $cf, $30
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $df, $20
    defb $ff, $00, $cf, $30
    defb $ff, $00, $ef, $10
    defb $ff, $00, $e3, $1c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $eb, $14
    defb $ff, $00, $eb, $14
    defb $ff, $00, $cb, $34
    defb $ff, $00, $db, $24
    defb $ff, $00, $fb, $04
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $f7, $08
    defb $ff, $00, $f7, $08
    defb $ff, $00, $f7, $08
    defb $ff, $00, $e7, $18
    defb $ff, $00, $8f, $70
    defb $ff, $00, $3f, $c0
    defb $fe, $01, $1f, $e0
; Column 1
    defb $fd, $02, $ff, $00
    defb $fc, $03, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $fe, $01, $3f, $c0
    defb $fc, $03, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fc, $03, $ff, $00
    defb $fc, $03, $ff, $00
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fd, $02, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $df, $20
    defb $ff, $00, $c7, $38
    defb $ff, $00, $ef, $10

mr_soft_frame4_shift7:
; Column 0
    defb $ff, $00, $f9, $06
    defb $ff, $00, $e7, $18
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $ef, $10
    defb $ff, $00, $e7, $18
    defb $ff, $00, $f7, $08
    defb $ff, $00, $f1, $0e
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f9, $06
    defb $ff, $00, $f5, $0a
    defb $ff, $00, $f5, $0a
    defb $ff, $00, $e5, $1a
    defb $ff, $00, $ed, $12
    defb $ff, $00, $fd, $02
    defb $ff, $00, $f9, $06
    defb $ff, $00, $fb, $04
    defb $ff, $00, $fb, $04
    defb $ff, $00, $fb, $04
    defb $ff, $00, $f3, $0c
    defb $ff, $00, $c7, $38
    defb $ff, $00, $9f, $60
    defb $ff, $00, $0f, $f0
; Column 1
    defb $fe, $01, $ff, $00
    defb $fe, $01, $3f, $c0
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $bf, $40
    defb $ff, $00, $9f, $60
    defb $ff, $00, $1f, $e0
    defb $fe, $01, $7f, $80
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $7f, $80
    defb $fe, $01, $7f, $80
    defb $ff, $00, $9f, $60
    defb $ff, $00, $cf, $30
    defb $ff, $00, $ff, $00
    defb $fe, $01, $ff, $00
    defb $fe, $01, $ff, $00
    defb $ff, $00, $7f, $80
    defb $ff, $00, $3f, $c0
    defb $ff, $00, $9f, $60
    defb $ff, $00, $cf, $30
    defb $ff, $00, $ef, $10
    defb $ff, $00, $e3, $1c
    defb $ff, $00, $f7, $08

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