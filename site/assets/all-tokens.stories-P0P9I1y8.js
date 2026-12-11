import{j as C}from"./iframe-Sl9476fi.js";import{T as v,r as f}from"./token-explorer-5BbpOUEI.js";import{t as n,a as z}from"./token-data-Bp8iRvxj.js";import"./preload-helper-PPVm8Dsz.js";import"./token-specimen-PrrpSY1D.js";import"./documentation-mode-DRo0RgGo.js";import"./documentation-select-DKJ97U9V.js";import"./select-Cjl3xiv7.js";import"./index-DVjkwZ4X.js";import"./index-BEXdnYXz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BKUn6EJw.js";import"./overlay-events-DX0noCzG.js";import"./multi-search-select-AvbUssiW.js";import"./field-presentation-_H_wDc1Z.js";/* empty css                    */import"./numeric-defaults-RYMSUR0g.js";import"./command-parts-C9v8djA3.js";import"./slot-DImzEioU.js";import"./useRender-DUuI_Ni7.js";import"./useRenderElement-iv3Q1r-a.js";import"./Input-DuTjONMS.js";import"./useIsoLayoutEffect-CGYThbgP.js";import"./useTimeout-DUX0OJzL.js";import"./useOnMount-CAwUTtqz.js";import"./useSetFieldFocused-BiPr7spn.js";import"./useBaseUiId-BxhNJ_sG.js";import"./reason-parts-B9pCebBR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BbeQgevO.js";import"./search-IWCeWMhA.js";import"./createLucideIcon-csgJm7aA.js";import"./popover-CTNz8QVP.js";/* empty css                 */import"./overlay-anchored-C-JsXkOG.js";import"./TooltipProvider-DU5QkViz.js";import"./ReactStore-SnKmFjS4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CGOeHwKr.js";import"./with-selector-DGzTtunV.js";import"./FloatingRootStore-CtjfhZcI.js";import"./useOpenChangeComplete-BZ6dLph7.js";import"./useAnimationFrame-B9gPQ5y8.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DKCQbbjj.js";import"./store-CC9ZXDn6.js";import"./useValueAsRef-CPUJB09u.js";import"./safePolygon-DRzr7PIX.js";import"./useFocus-Ci1pRaMB.js";import"./usePopupHandleStore-Ci7fu452.js";import"./FloatingPortalLite-DZ_Bg_XR.js";import"./usePositioner-BbABe8oX.js";import"./DirectionContext-CwW_PyxB.js";/* empty css                            */import"./PopoverPopup-B3TLphEr.js";import"./useButton-CZCHCmN7.js";import"./useTriggerFocusGuards-PrOldCol.js";import"./useOpenInteractionType-BgqBYdhZ.js";import"./inertValue-CwZijkGi.js";import"./useTriggerSwitchTransition-CkVSMAoa.js";import"./useAnchoredPopupScrollLock-D1DMd1Va.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Cdlxx5gu.js";import"./PreviewCardPopup-BuzQIZnm.js";import"./use-group-length-Bp4KG1-y.js";import"./ProxyLoader-pFYe7lMZ.js";import"./useTranslation-l_eHui49.js";import"./Typography-CAZ04hh4.js";import"./tooltip-Bpyxjhh6.js";import"./x-D0pGc9Lf.js";import"./chevron-down-DcEMTeIS.js";import"./check-DGN7QU5k.js";import"./DirectionProvider-B28uGp1d.js";import"./chevron-up-C7AzT8M_.js";import"./SelectSeparator-CPBjClSR.js";import"./ListboxSeparator-D0LKMpu_.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C24RHiaF.js";import"./getPseudoElementBounds-DQ9elmuN.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-heWo3q_E.js";import"./CompositeList-Dn9Gt_M-.js";import"./useCompositeListItem-BgRL93eK.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BAEcfd2L.js";import"./documentation-session-DLp1KgzS.js";import"./table-Col5NJE5.js";/* empty css                       */import"./copy-LQOLTl1C.js";const{expect:e,userEvent:a,within:i}=__STORYBOOK_MODULE_TEST__,Bt={title:"Migration audit/Token registry",id:"migration-audit-token-registry-all-tokens",component:v,tags:["autodocs"],args:{initialTier:"all"},parameters:{layout:"fullscreen",controls:{disable:!0},docs:{page:()=>C.jsx(v,{initialTier:"all"})}}},p={},g={name:"Search and category anchors",play:async({canvasElement:u})=>{const t=i(u),s=i(t.getByRole("group",{name:"Token layer"})),r=()=>u.querySelectorAll(".pf-token-registry-table tbody tr");await e(t.queryByRole("button",{name:"Previous tokens"})).not.toBeInTheDocument(),await e(t.queryByRole("button",{name:"Next tokens"})).not.toBeInTheDocument(),await e(r()).toHaveLength(n.length),await e(s.getByRole("button",{name:"All tokens"})).toHaveAttribute("aria-pressed","true");const w=i(t.getByRole("navigation",{name:"Token categories"})).getByRole("link",{name:/^Colors\s*\d+$/}),d=new Set(n.map(f));await e(t.getAllByRole("table")).toHaveLength(d.size);const l=new Map;for(const o of d){const y=t.getByRole("table",{name:o});for(const m of y.querySelectorAll("tbody [data-token-name]"))m.dataset.tokenName&&l.set(m.dataset.tokenName,o)}await e(l.size).toBe(n.length),await e(n.every(o=>l.get(o.name)===f(o))).toBe(!0);const R=[["--semantic-color-fill-default-lightest","Colors","Fill"],["--semantic-color-border-default-subtle","Colors","Border"],["--semantic-color-text-danger-darkest-themeDefault","Colors","Text"],["--semantic-color-dataviz-categorical-red","Colors","Data visualization"],["--group-menu-color-fill-selected-neutral","Colors","Fill"],["--group-input-color-fill-selected-neutral","Colors","Fill"],["--group-layout-landing-padding","Spacing","Padding"],["--group-layout-landing-gap","Spacing","Gap"],["--group-input-editor-space","Spacing","Margin"],["--semantic-font-size-tiny","Typography","Font size"],["--semantic-size-extra-small","Dimensions","Size"]];await Promise.all(R.map(async([o,y,m])=>{await e(l.get(o)).toBe(y);const T=u.querySelector(`[data-token-name="${o}"]`)?.closest("tr")?.cells[1];await e(T).toHaveTextContent(m)}));const k=w.getAttribute("href")?.slice(1);if(!k)throw new Error("Category navigation must target a section heading");await a.click(w),await e(document.getElementById(k)).toHaveFocus(),await e(r()).toHaveLength(n.length),await a.click(s.getByRole("button",{name:"Semantics"})),await e(r()).toHaveLength(n.filter(o=>o.tier==="semantic").length),await e(t.queryByRole("combobox",{name:"Mapping"})).not.toBeInTheDocument();const B=t.getByRole("textbox",{name:"Search tokens"});await a.click(B),await a.paste("--semantic-font-size-tiny");const b=t.getByRole("button",{name:"Inspect --semantic-font-size-tiny"}).closest("tr");if(!b)throw new Error("Expected a semantic token row");const h=i(b).getAllByRole("cell");await Promise.all([h[2],h[4]].map(o=>e(i(o).getByRole("img",{name:"Font size preview: 0.75rem"})).toBeVisible())),await a.click(s.getByRole("button",{name:"Groups"})),await e(r()).toHaveLength(n.filter(o=>o.tier==="group").length),await a.click(B),await a.paste("--group-trigger-color-fill-background"),await a.click(t.getByRole("button",{name:"Inspect --group-trigger-color-fill-background"}));const c=i(t.getByRole("complementary",{name:"Token details"})),x=z.get("--group-trigger-color-fill-background")?.semantic;if(!x)throw new Error("Trigger background must reference a canonical semantic choice");await e(c.getByRole("button",{name:x})).toBeVisible(),await e(c.getByText("Compatibility utility key")).toBeVisible(),await e(c.getByText("Existing Tailwind compatibility classes")).toBeVisible(),await e(c.getByText("bg-bg-trigger-background")).toBeVisible(),await a.clear(t.getByRole("textbox",{name:"Search tokens"})),await a.paste("no-such-source-token"),await e(t.getByText("No matching tokens")).toBeVisible(),await a.click(t.getByRole("button",{name:"Clear filters"})),await e(t.queryByText("No matching tokens")).not.toBeInTheDocument(),await a.click(s.getByRole("button",{name:"All tokens"})),await e(r()).toHaveLength(n.length)}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Search and category anchors",
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const layers = within(canvas.getByRole("group", {
      name: "Token layer"
    }));
    const rows = () => canvasElement.querySelectorAll(".pf-token-registry-table tbody tr");
    await expect(canvas.queryByRole("button", {
      name: "Previous tokens"
    })).not.toBeInTheDocument();
    await expect(canvas.queryByRole("button", {
      name: "Next tokens"
    })).not.toBeInTheDocument();
    await expect(rows()).toHaveLength(tokenRows.length);
    await expect(layers.getByRole("button", {
      name: "All tokens"
    })).toHaveAttribute("aria-pressed", "true");
    const categories = within(canvas.getByRole("navigation", {
      name: "Token categories"
    }));
    const category = categories.getByRole("link", {
      name: /^Colors\\s*\\d+$/
    });
    const expectedCategories = new Set(tokenRows.map(registryCategory));
    await expect(canvas.getAllByRole("table")).toHaveLength(expectedCategories.size);
    const actualCategories = new Map<string, string>();
    for (const name of expectedCategories) {
      const table = canvas.getByRole("table", {
        name
      });
      for (const button of table.querySelectorAll<HTMLButtonElement>("tbody [data-token-name]")) {
        if (button.dataset.tokenName) actualCategories.set(button.dataset.tokenName, name);
      }
    }
    await expect(actualCategories.size).toBe(tokenRows.length);
    await expect(tokenRows.every(row => actualCategories.get(row.name) === registryCategory(row))).toBe(true);
    const samples = [["--semantic-color-fill-default-lightest", "Colors", "Fill"], ["--semantic-color-border-default-subtle", "Colors", "Border"], ["--semantic-color-text-danger-darkest-themeDefault", "Colors", "Text"], ["--semantic-color-dataviz-categorical-red", "Colors", "Data visualization"], ["--group-menu-color-fill-selected-neutral", "Colors", "Fill"], ["--group-input-color-fill-selected-neutral", "Colors", "Fill"], ["--group-layout-landing-padding", "Spacing", "Padding"], ["--group-layout-landing-gap", "Spacing", "Gap"], ["--group-input-editor-space", "Spacing", "Margin"], ["--semantic-font-size-tiny", "Typography", "Font size"], ["--semantic-size-extra-small", "Dimensions", "Size"]];
    await Promise.all(samples.map(async ([tokenName, tableName, type]) => {
      await expect(actualCategories.get(tokenName)).toBe(tableName);
      const typeCell = canvasElement.querySelector(\`[data-token-name="\${tokenName}"]\`)?.closest("tr")?.cells[1];
      await expect(typeCell).toHaveTextContent(type);
    }));
    const targetId = category.getAttribute("href")?.slice(1);
    if (!targetId) throw new Error("Category navigation must target a section heading");
    await userEvent.click(category);
    await expect(document.getElementById(targetId)).toHaveFocus();
    await expect(rows()).toHaveLength(tokenRows.length);
    await userEvent.click(layers.getByRole("button", {
      name: "Semantics"
    }));
    await expect(rows()).toHaveLength(tokenRows.filter(row => row.tier === "semantic").length);
    await expect(canvas.queryByRole("combobox", {
      name: "Mapping"
    })).not.toBeInTheDocument();
    const search = canvas.getByRole("textbox", {
      name: "Search tokens"
    });
    await userEvent.click(search);
    await userEvent.paste("--semantic-font-size-tiny");
    const sizeToken = canvas.getByRole("button", {
      name: "Inspect --semantic-font-size-tiny"
    });
    const sizeRow = sizeToken.closest("tr");
    if (!sizeRow) throw new Error("Expected a semantic token row");
    const sizeCells = within(sizeRow).getAllByRole("cell");
    await Promise.all([sizeCells[2], sizeCells[4]].map(value => expect(within(value).getByRole("img", {
      name: "Font size preview: 0.75rem"
    })).toBeVisible()));
    await userEvent.click(layers.getByRole("button", {
      name: "Groups"
    }));
    await expect(rows()).toHaveLength(tokenRows.filter(row => row.tier === "group").length);
    await userEvent.click(search);
    // Exercise the search with a real paste rather than rerendering the entire
    // registry for every character in a long CSS identifier.
    await userEvent.paste("--group-trigger-color-fill-background");
    await userEvent.click(canvas.getByRole("button", {
      name: "Inspect --group-trigger-color-fill-background"
    }));
    const details = within(canvas.getByRole("complementary", {
      name: "Token details"
    }));
    const semantic = tokenByName.get("--group-trigger-color-fill-background")?.semantic;
    if (!semantic) throw new Error("Trigger background must reference a canonical semantic choice");
    await expect(details.getByRole("button", {
      name: semantic
    })).toBeVisible();
    await expect(details.getByText("Compatibility utility key")).toBeVisible();
    await expect(details.getByText("Existing Tailwind compatibility classes")).toBeVisible();
    await expect(details.getByText("bg-bg-trigger-background")).toBeVisible();
    await userEvent.clear(canvas.getByRole("textbox", {
      name: "Search tokens"
    }));
    await userEvent.paste("no-such-source-token");
    await expect(canvas.getByText("No matching tokens")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear filters"
    }));
    await expect(canvas.queryByText("No matching tokens")).not.toBeInTheDocument();
    await userEvent.click(layers.getByRole("button", {
      name: "All tokens"
    }));
    await expect(rows()).toHaveLength(tokenRows.length);
  }
}`,...g.parameters?.docs?.source}}};const bt=["Browse","SearchAndPaginate"];export{p as Browse,g as SearchAndPaginate,bt as __namedExportsOrder,Bt as default};
