export function llogarit(cmimi, persona, buxheti) {
    if (!Number.isFinite(cmimi) || !Number.isFinite(persona) || !Number.isFinite(buxheti)) {
        return { ok: false, error: "Vlerat duhet të jenë numra të fundëm." };
    }

    if (cmimi < 0 || buxheti < 0) {
        return { ok: false, error: "Cmimi dhe buxheti nuk mund të jenë negativë." };
    }

    if (!Number.isInteger(persona) || persona < 1 || persona > 5) {
        return { ok: false, error: "Numri i personave duhet të jetë numër i plotë nga 1 deri në 5." };
    }

    const cmimiNeCent = Math.round(cmimi * 100);
    const buxhetiNeCent = Math.round(buxheti * 100);

    const totalNeCent = cmimiNeCent * persona;
    const mbetjaNeCent = buxhetiNeCent - totalNeCent;

    const total = totalNeCent / 100;
    const mbetja = mbetjaNeCent / 100;
    const brenda = totalNeCent <= buxhetiNeCent;

    return {
        ok: true,
        total: total,
        mbetja: mbetja,
        brenda: brenda
    };
}