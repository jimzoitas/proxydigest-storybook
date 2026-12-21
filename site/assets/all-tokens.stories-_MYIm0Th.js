import{j as C}from"./iframe-BljgErXe.js";import{T as v,r as f}from"./token-explorer-CqruhuF0.js";import{t as n,a as z}from"./token-data-BO7Qznm_.js";import"./preload-helper-PPVm8Dsz.js";import"./token-specimen-B8ug9NS1.js";import"./documentation-mode-3BoZu7UY.js";import"./documentation-select-Bg_C3yuu.js";import"./select-ncrTcapU.js";import"./index-B__5Tu47.js";import"./index-DY_SXQ3i.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BkZP1O3P.js";import"./overlay-events-Dy8mSE4v.js";import"./multi-search-select-CFM3w7WD.js";import"./field-presentation-D9_Dm0QP.js";/* empty css                    */import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-CUq5XPDz.js";import"./slot-m8fhusil.js";import"./useRender-Bo6MnhBr.js";import"./useRenderElement-Dn5xL1n0.js";import"./Input-4UamKVAZ.js";import"./useIsoLayoutEffect-SDfA5RFh.js";import"./useTimeout-cNe1pqXy.js";import"./useOnMount-MLAoHHzd.js";import"./useSetFieldFocused-CfvVk19F.js";import"./useBaseUiId-oDVhQ6R-.js";import"./reason-parts-Dh5QZP53.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CiGSsfEr.js";import"./search-NyutnCUe.js";import"./createLucideIcon-_Y3dXDYw.js";import"./popover-CUG-O1_V.js";/* empty css                 */import"./overlay-anchored-BmuJBY3a.js";import"./TooltipProvider-ChHIYx_k.js";import"./ReactStore-CjnB_4Kj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CzL6mb_P.js";import"./with-selector-CAEKayiU.js";import"./FloatingRootStore-id1jxdQa.js";import"./useOpenChangeComplete-Colmwv6X.js";import"./useAnimationFrame-CfElf1XU.js";import"./useTransitionStatus-cf5iI7CY.js";import"./store-7SyPH1je.js";import"./useValueAsRef-CsMSaZDi.js";import"./safePolygon-BnzZEm0S.js";import"./useFocus-D-b6YweI.js";import"./usePopupHandleStore-nufftRks.js";import"./FloatingPortalLite-CGdpBU5y.js";import"./usePositioner-Cjqalc8X.js";import"./DirectionContext-CN6Vp0XL.js";/* empty css                            */import"./PopoverPopup-BAVXDrTh.js";import"./useButton-cA-lhAxu.js";import"./useTriggerFocusGuards-C4IhRiFS.js";import"./useOpenInteractionType-ZBA3rOVr.js";import"./inertValue-Do5_Jgz2.js";import"./useTriggerSwitchTransition-BlJPVkUv.js";import"./useAnchoredPopupScrollLock-Cx9_Szh3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dk-kOt5D.js";import"./PreviewCardPopup-szYxXT8K.js";import"./use-group-length-DieNwlPN.js";import"./ProxyLoader-Bc3gJoNZ.js";import"./useTranslation-DOlUuXHz.js";import"./Typography-DOGDBvrC.js";import"./tooltip-DCmr5gLo.js";import"./x-BKkbvxHR.js";import"./chevron-down-IwH_yOCk.js";import"./check-CcMishvw.js";import"./DirectionProvider-B5k8zQy3.js";import"./chevron-up-BDevOpoi.js";import"./SelectSeparator-BUO0IBQB.js";import"./ListboxSeparator-CCPGFPlq.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BIz0Uo1u.js";import"./getPseudoElementBounds-2xANQ2iO.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BduPiFtx.js";import"./CompositeList-1VNKkXwE.js";import"./useCompositeListItem-F1j6LP_v.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Cf2GKXeI.js";import"./documentation-session-0dcbZmh2.js";import"./table-DmFxPYZB.js";/* empty css                       */import"./copy-DO3Lsr09.js";const{expect:e,userEvent:a,within:i}=__STORYBOOK_MODULE_TEST__,kt={title:"Migration audit/Token registry",id:"migration-audit-token-registry-all-tokens",component:v,tags:["autodocs"],args:{initialTier:"all"},parameters:{layout:"fullscreen",controls:{disable:!0},docs:{page:()=>C.jsx(v,{initialTier:"all"})}}},g={},p={name:"Search and category anchors",play:async({canvasElement:u})=>{const t=i(u),s=i(t.getByRole("group",{name:"Token layer"})),r=()=>u.querySelectorAll(".pf-token-registry-table tbody tr");await e(t.queryByRole("button",{name:"Previous tokens"})).not.toBeInTheDocument(),await e(t.queryByRole("button",{name:"Next tokens"})).not.toBeInTheDocument(),await e(r()).toHaveLength(n.length),await e(s.getByRole("button",{name:"All tokens"})).toHaveAttribute("aria-pressed","true");const w=i(t.getByRole("navigation",{name:"Token categories"})).getByRole("link",{name:/^Colors\s*\d+$/}),d=new Set(n.map(f));await e(t.getAllByRole("table")).toHaveLength(d.size);const l=new Map;for(const o of d){const y=t.getByRole("table",{name:o});for(const m of y.querySelectorAll("tbody [data-token-name]"))m.dataset.tokenName&&l.set(m.dataset.tokenName,o)}await e(l.size).toBe(n.length),await e(n.every(o=>l.get(o.name)===f(o))).toBe(!0);const R=[["--semantic-color-fill-default-lightest","Colors","Fill"],["--semantic-color-border-default-subtle","Colors","Border"],["--semantic-color-text-danger-darkest-themeDefault","Colors","Text"],["--semantic-color-dataviz-categorical-red","Colors","Data visualization"],["--group-menu-color-fill-selected-neutral","Colors","Fill"],["--group-input-color-fill-selected-neutral","Colors","Fill"],["--group-layout-landing-padding","Spacing","Padding"],["--group-layout-landing-gap","Spacing","Gap"],["--group-input-editor-space","Spacing","Margin"],["--semantic-font-size-tiny","Typography","Font size"],["--semantic-size-extra-small","Dimensions","Size"]];await Promise.all(R.map(async([o,y,m])=>{await e(l.get(o)).toBe(y);const T=u.querySelector(`[data-token-name="${o}"]`)?.closest("tr")?.cells[1];await e(T).toHaveTextContent(m)}));const k=w.getAttribute("href")?.slice(1);if(!k)throw new Error("Category navigation must target a section heading");await a.click(w),await e(document.getElementById(k)).toHaveFocus(),await e(r()).toHaveLength(n.length),await a.click(s.getByRole("button",{name:"Semantics"})),await e(r()).toHaveLength(n.filter(o=>o.tier==="semantic").length),await e(t.queryByRole("combobox",{name:"Mapping"})).not.toBeInTheDocument();const B=t.getByRole("textbox",{name:"Search tokens"});await a.click(B),await a.paste("--semantic-font-size-tiny");const b=t.getByRole("button",{name:"Inspect --semantic-font-size-tiny"}).closest("tr");if(!b)throw new Error("Expected a semantic token row");const h=i(b).getAllByRole("cell");await Promise.all([h[2],h[4]].map(o=>e(i(o).getByRole("img",{name:"Font size preview: 0.75rem"})).toBeVisible())),await a.click(s.getByRole("button",{name:"Groups"})),await e(r()).toHaveLength(n.filter(o=>o.tier==="group").length),await a.click(B),await a.paste("--group-trigger-color-fill-background"),await a.click(t.getByRole("button",{name:"Inspect --group-trigger-color-fill-background"}));const c=i(t.getByRole("complementary",{name:"Token details"})),x=z.get("--group-trigger-color-fill-background")?.semantic;if(!x)throw new Error("Trigger background must reference a canonical semantic choice");await e(c.getByRole("button",{name:x})).toBeVisible(),await e(c.getByText("Compatibility utility key")).toBeVisible(),await e(c.getByText("Existing Tailwind compatibility classes")).toBeVisible(),await e(c.getByText("bg-bg-trigger-background")).toBeVisible(),await a.clear(t.getByRole("textbox",{name:"Search tokens"})),await a.paste("no-such-source-token"),await e(t.getByText("No matching tokens")).toBeVisible(),await a.click(t.getByRole("button",{name:"Clear filters"})),await e(t.queryByText("No matching tokens")).not.toBeInTheDocument(),await a.click(s.getByRole("button",{name:"All tokens"})),await e(r()).toHaveLength(n.length)}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{}",...g.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const Bt=["Browse","SearchAndPaginate"];export{g as Browse,p as SearchAndPaginate,Bt as __namedExportsOrder,kt as default};
