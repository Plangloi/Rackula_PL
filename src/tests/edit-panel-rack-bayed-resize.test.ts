/**
 * Changing the height of a bayed rack in the edit panel resizes every bay in
 * its group together, so bays keep sharing one height.
 */
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/svelte";
import TestSidePanelContent from "./helpers/TestSidePanelContent.svelte";
import { resetLayoutStore, getLayoutStore } from "$lib/stores/layout.svelte";
import {
  resetSelectionStore,
  getSelectionStore,
} from "$lib/stores/selection.svelte";
import { resetUIStore } from "$lib/stores/ui.svelte";
import { resetHistoryStore } from "$lib/stores/history.svelte";

function renderEditTab() {
  return render(TestSidePanelContent, {
    props: { activeTab: "edit", onTabChange: () => {} },
  });
}

async function setHeight(value: number) {
  const input = screen.getByLabelText("Height");
  await fireEvent.input(input, { target: { value: String(value) } });
  await fireEvent.change(input, { target: { value: String(value) } });
}

describe("EditPanelRack height for bayed racks", () => {
  beforeEach(() => {
    resetLayoutStore();
    resetHistoryStore();
    resetSelectionStore();
    resetUIStore();
  });

  it("resizes every bay in the group together", async () => {
    const layoutStore = getLayoutStore();
    const result = layoutStore.addBayedRackGroup("Bay", 3, 12)!;
    getSelectionStore().selectRack(result.racks[1].id);
    renderEditTab();

    await setHeight(24);

    const ids = result.racks.map((r) => r.id);
    const heights = layoutStore.racks
      .filter((r) => ids.includes(r.id))
      .map((r) => r.height);
    expect(heights).toEqual([24, 24, 24]);
  });

  it("one undo restores every bay's height", async () => {
    const layoutStore = getLayoutStore();
    const result = layoutStore.addBayedRackGroup("Bay", 2, 12)!;
    getSelectionStore().selectRack(result.racks[0].id);
    renderEditTab();

    await setHeight(20);
    layoutStore.undo();

    const ids = result.racks.map((r) => r.id);
    const heights = layoutStore.racks
      .filter((r) => ids.includes(r.id))
      .map((r) => r.height);
    expect(heights).toEqual([12, 12]);
  });

  it("refuses to shrink below a device in another bay", async () => {
    const layoutStore = getLayoutStore();
    const result = layoutStore.addBayedRackGroup("Bay", 2, 12)!;
    layoutStore.placeDevice(result.racks[1].id, "1u-server", 10);
    getSelectionStore().selectRack(result.racks[0].id);
    renderEditTab();

    await setHeight(6);

    expect(screen.getByText(/Cannot resize/)).toBeInTheDocument();
    const ids = result.racks.map((r) => r.id);
    const heights = layoutStore.racks
      .filter((r) => ids.includes(r.id))
      .map((r) => r.height);
    expect(heights).toEqual([12, 12]);
  });
});
