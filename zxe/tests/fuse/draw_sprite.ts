// The export holds sprite data only, so this is the routine a game would need. It draws one
// layer of one sprite into a buffer 4 bytes wide, so that every exported byte is used.
//   IX = first byte wanted, HL = buffer; blit_cols, blit_rows, blit_stride (bytes for each row
//   of the data), blit_pair (offset to the spill byte, 0 if there is none), blit_op.
export const BLIT = `
blit_cols:   defb 0
blit_rows:   defb 0
blit_stride: defb 0
blit_pair:   defb 0
blit:
        ld a,(blit_pair)
        ld (blit_second+2),a
        ld a,(blit_op)
        ld (blit_first),a
        ld (blit_next),a
        ld a,(blit_cols)
blit_column:
        push af
        push hl
        ld a,(blit_rows)
        ld b,a
blit_row:
        ld a,(ix+0)
blit_first:
        or (hl)
        ld (hl),a
        ld a,(blit_pair)
        or a
        jr z,blit_down
        inc hl
blit_second:
        ld a,(ix+0)
blit_next:
        or (hl)
        ld (hl),a
        dec hl
blit_down:
        ld de,4
        add hl,de
        ld a,(blit_stride)
        ld e,a
        add ix,de
        djnz blit_row
        pop hl
        inc hl
        pop af
        dec a
        jr nz,blit_column
        ret
blit_op:     defb 0
`;
