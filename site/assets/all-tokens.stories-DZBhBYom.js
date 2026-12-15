import{j as C}from"./iframe-BsAl6Sa_.js";import{T as v,r as f}from"./token-explorer-CAMaAyVN.js";import{t as n,a as z}from"./token-data-CZJWyfxW.js";import"./preload-helper-PPVm8Dsz.js";import"./token-specimen-BnDypoXZ.js";import"./documentation-mode-BIOABM9e.js";import"./documentation-select-D96K5pfm.js";import"./select-CuZFzpZh.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-QwwPKF6W.js";import"./overlay-events-BvV6MZf3.js";import"./multi-search-select-CbmBxZvK.js";import"./field-presentation-B2VHsrG3.js";/* empty css                    */import"./numeric-defaults-BaDIK_fA.js";import"./command-parts-CUsGM5bQ.js";import"./slot-s0FdWE8w.js";import"./useRender-LQO7Jkv8.js";import"./useRenderElement-gHkvd7fG.js";import"./Input-CN2GkIu1.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useTimeout-C1qVtmOK.js";import"./useOnMount-DYUkjYsl.js";import"./useSetFieldFocused-Dp_0VIDL.js";import"./useBaseUiId-0TWKCUhR.js";import"./reason-parts-DqKsdC5t.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-2gSlFyzD.js";import"./search-C9T-S8DA.js";import"./createLucideIcon-EFLhlGgX.js";import"./popover-C-Z2KHYL.js";/* empty css                 */import"./overlay-anchored-BVqjLGo7.js";import"./TooltipProvider-DRcbEASK.js";import"./ReactStore-DQDyePqS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BgeSxt39.js";import"./with-selector-DlUVWgFH.js";import"./FloatingRootStore-CKZRaLpI.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./useAnimationFrame-gSJXAqu9.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gHQJ3Dxh.js";import"./store-SMXkMIgy.js";import"./useValueAsRef-DSRaxZ7I.js";import"./safePolygon-Dr-WknvY.js";import"./useFocus-CZJe61-q.js";import"./usePopupHandleStore-BVmake-6.js";import"./FloatingPortalLite-D4-AKKtC.js";import"./usePositioner-C5c3j8Uw.js";import"./DirectionContext-DV8-hmN6.js";/* empty css                            */import"./PopoverPopup-C_Hr_li4.js";import"./useButton-x1zgUIn0.js";import"./useTriggerFocusGuards-BnDrDD1L.js";import"./useOpenInteractionType-DYFXQBf0.js";import"./inertValue-BuS5X-bJ.js";import"./useTriggerSwitchTransition-B8r0yCUU.js";import"./useAnchoredPopupScrollLock-DGsanrxM.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-meGvh2jV.js";import"./PreviewCardPopup-Dgl_WvQy.js";import"./use-group-length-BOdTKn4A.js";import"./ProxyLoader-cF0vM6Xd.js";import"./useTranslation-C4sXb2kR.js";import"./Typography-Hg8jaks1.js";import"./tooltip-CVskSX3p.js";import"./x-BX3e9e0i.js";import"./chevron-down-BMkjelGs.js";import"./check-04HTCRAw.js";import"./DirectionProvider-B0hsbB_e.js";import"./chevron-up-D_Ugbhui.js";import"./SelectSeparator-dZdVtttz.js";import"./ListboxSeparator-oWZY-59H.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-rr0lp921.js";import"./getPseudoElementBounds-uO4QQEfo.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-6Z4259V1.js";import"./CompositeList-D8hnLZk9.js";import"./useCompositeListItem-BZXHJN1L.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DFCd93FU.js";import"./documentation-session-BpRP9Aos.js";import"./table-C9jXDw0f.js";/* empty css                       */import"./copy-P-HleYU-.js";const{expect:e,userEvent:a,within:i}=__STORYBOOK_MODULE_TEST__,Bt={title:"Migration audit/Token registry",id:"migration-audit-token-registry-all-tokens",component:v,tags:["autodocs"],args:{initialTier:"all"},parameters:{layout:"fullscreen",controls:{disable:!0},docs:{page:()=>C.jsx(v,{initialTier:"all"})}}},p={},g={name:"Search and category anchors",play:async({canvasElement:u})=>{const t=i(u),s=i(t.getByRole("group",{name:"Token layer"})),r=()=>u.querySelectorAll(".pf-token-registry-table tbody tr");await e(t.queryByRole("button",{name:"Previous tokens"})).not.toBeInTheDocument(),await e(t.queryByRole("button",{name:"Next tokens"})).not.toBeInTheDocument(),await e(r()).toHaveLength(n.length),await e(s.getByRole("button",{name:"All tokens"})).toHaveAttribute("aria-pressed","true");const w=i(t.getByRole("navigation",{name:"Token categories"})).getByRole("link",{name:/^Colors\s*\d+$/}),d=new Set(n.map(f));await e(t.getAllByRole("table")).toHaveLength(d.size);const l=new Map;for(const o of d){const y=t.getByRole("table",{name:o});for(const m of y.querySelectorAll("tbody [data-token-name]"))m.dataset.tokenName&&l.set(m.dataset.tokenName,o)}await e(l.size).toBe(n.length),await e(n.every(o=>l.get(o.name)===f(o))).toBe(!0);const R=[["--semantic-color-fill-default-lightest","Colors","Fill"],["--semantic-color-border-default-subtle","Colors","Border"],["--semantic-color-text-danger-darkest-themeDefault","Colors","Text"],["--semantic-color-dataviz-categorical-red","Colors","Data visualization"],["--group-menu-color-fill-selected-neutral","Colors","Fill"],["--group-input-color-fill-selected-neutral","Colors","Fill"],["--group-layout-landing-padding","Spacing","Padding"],["--group-layout-landing-gap","Spacing","Gap"],["--group-input-editor-space","Spacing","Margin"],["--semantic-font-size-tiny","Typography","Font size"],["--semantic-size-extra-small","Dimensions","Size"]];await Promise.all(R.map(async([o,y,m])=>{await e(l.get(o)).toBe(y);const T=u.querySelector(`[data-token-name="${o}"]`)?.closest("tr")?.cells[1];await e(T).toHaveTextContent(m)}));const k=w.getAttribute("href")?.slice(1);if(!k)throw new Error("Category navigation must target a section heading");await a.click(w),await e(document.getElementById(k)).toHaveFocus(),await e(r()).toHaveLength(n.length),await a.click(s.getByRole("button",{name:"Semantics"})),await e(r()).toHaveLength(n.filter(o=>o.tier==="semantic").length),await e(t.queryByRole("combobox",{name:"Mapping"})).not.toBeInTheDocument();const B=t.getByRole("textbox",{name:"Search tokens"});await a.click(B),await a.paste("--semantic-font-size-tiny");const b=t.getByRole("button",{name:"Inspect --semantic-font-size-tiny"}).closest("tr");if(!b)throw new Error("Expected a semantic token row");const h=i(b).getAllByRole("cell");await Promise.all([h[2],h[4]].map(o=>e(i(o).getByRole("img",{name:"Font size preview: 0.75rem"})).toBeVisible())),await a.click(s.getByRole("button",{name:"Groups"})),await e(r()).toHaveLength(n.filter(o=>o.tier==="group").length),await a.click(B),await a.paste("--group-trigger-color-fill-background"),await a.click(t.getByRole("button",{name:"Inspect --group-trigger-color-fill-background"}));const c=i(t.getByRole("complementary",{name:"Token details"})),x=z.get("--group-trigger-color-fill-background")?.semantic;if(!x)throw new Error("Trigger background must reference a canonical semantic choice");await e(c.getByRole("button",{name:x})).toBeVisible(),await e(c.getByText("Compatibility utility key")).toBeVisible(),await e(c.getByText("Existing Tailwind compatibility classes")).toBeVisible(),await e(c.getByText("bg-bg-trigger-background")).toBeVisible(),await a.clear(t.getByRole("textbox",{name:"Search tokens"})),await a.paste("no-such-source-token"),await e(t.getByText("No matching tokens")).toBeVisible(),await a.click(t.getByRole("button",{name:"Clear filters"})),await e(t.queryByText("No matching tokens")).not.toBeInTheDocument(),await a.click(s.getByRole("button",{name:"All tokens"})),await e(r()).toHaveLength(n.length)}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
