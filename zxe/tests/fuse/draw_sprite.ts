// The export holds sprite data only, so this is the routine a game would need. It draws one
// layer of one sprite into a buffer 4 bytes wide, so that every exported byte is used.
//   IX = first byte wanted, HL = buffer; blit_cols (bytes in each row), blit_rows,
//   blit_step (1, or 2 to take every other byte of an interleaved row), blit_op.
export const BLIT = `
blit_cols:   defb 0
blit_rows:   defb 0
blit_step:   defb 0
blit:
        ld a,(blit_op)
        ld (blit_byte+3),a
        ld a,(blit_rows)
        ld c,a
blit_row:
        push hl
        ld a,(blit_cols)
        ld b,a
blit_byte:
        ld a,(ix+0)
        or (hl)
        ld (hl),a
        inc hl
        ld a,(blit_step)
        ld e,a
        ld d,0
        add ix,de
        djnz blit_byte
        pop hl
        ld de,4
        add hl,de
        dec c
        jr nz,blit_row
        ret
blit_op:     defb 0
`;
