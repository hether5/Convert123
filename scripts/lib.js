exports.modName = "novel-template";

exports.addResourceGrid = (table, items, holder, onSelect) => {
    const COLS = 8, GROUP = 4, GROUP_GAP = 12;
    let n = 0;
    table.table(Styles.black6, cons(grid => {
        grid.margin(4);
        grid.defaults().size(40);
        for (let i = 0; i < items.size; i++) {
            let item = items.get(i);
            if (!item.unlockedNow()) continue;
            try { if (Vars.state.rules.hiddenBuildItems.contains(item)) continue; } catch (e) {}
            let cell = grid.button(new TextureRegionDrawable(item.uiIcon), Styles.clearNoneTogglei, 24, run(() => {
                onSelect(holder() == item ? null : item);
            }));
            cell.checked(boolf(b => holder() == item));
            cell.tooltip(item.localizedName);
            n++;
            if (n % COLS == 0) cell.row();
            else if (n % GROUP == 0) cell.padRight(GROUP_GAP);
        }
    }));
};

exports.cons2 = func => new Cons2({ get: (first, second) => func(first, second) });
exports.func = getter => new Func({ get: getter });
exports.loadRegion = name => {
    if (Vars.headless === true) return null;
    return Core.atlas.find(exports.modName + "-" + name, "error");
};
exports.enableAllEnvironments = block => {
    try {
        block.envEnabled = Packages.mindustry.type.Env.any;
        block.envDisabled = Packages.mindustry.type.Env.none;
        block.envRequired = Packages.mindustry.type.Env.none;
    } catch (e) {}
};
