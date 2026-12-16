import{j as C}from"./iframe-B0U7VDM3.js";import{T as v,r as f}from"./token-explorer-ScpESzz_.js";import{t as n,a as z}from"./token-data-CxT9JGbr.js";import"./preload-helper-PPVm8Dsz.js";import"./token-specimen-DjnKQA0I.js";import"./documentation-mode-quZu4l2I.js";import"./documentation-select-vcJrYlMp.js";import"./select-BBTU7uh6.js";import"./index-DwrNXSD_.js";import"./index-CODxXjWr.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-MAMbrrx0.js";import"./overlay-events-EQrj8SN6.js";import"./multi-search-select-B6eigH6B.js";import"./field-presentation-oujLIjej.js";/* empty css                    */import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-BSnA5GOK.js";import"./slot-CBedx7aD.js";import"./useRender-CXtNnCwu.js";import"./useRenderElement-B7KeiO5H.js";import"./Input-DEiA6Hef.js";import"./useIsoLayoutEffect-7LM6NWe1.js";import"./useTimeout-c9EwMmcQ.js";import"./useOnMount-DYhbhnNG.js";import"./useSetFieldFocused-7nc_2NUo.js";import"./useBaseUiId-CgR1faIP.js";import"./reason-parts-B5D2EHzm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CGVyTQZE.js";import"./search-B4OP2i4U.js";import"./createLucideIcon-Dl6ToLoB.js";import"./popover-C1h5nbJc.js";/* empty css                 */import"./overlay-anchored-j5MCR6BF.js";import"./TooltipProvider-CT0WnOVp.js";import"./ReactStore-CYLuF_4S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-yIfbcfRr.js";import"./with-selector-BzXJIVck.js";import"./FloatingRootStore-Cqtob5Eh.js";import"./useOpenChangeComplete-DYy7dPvv.js";import"./useAnimationFrame-BxVclzRw.js";import"./useTransitionStatus-AapAxqlv.js";import"./store-DpcLbiO-.js";import"./useValueAsRef-D7KRNm58.js";import"./safePolygon-DhsLfB6Z.js";import"./useFocus-Dt-yo6ri.js";import"./usePopupHandleStore-D8cjlEEe.js";import"./FloatingPortalLite-7jnK36NE.js";import"./usePositioner-D8meXAyN.js";import"./DirectionContext-B-33kExt.js";/* empty css                            */import"./PopoverPopup-BTYUQWd0.js";import"./useButton-C8kSGF5t.js";import"./useTriggerFocusGuards-BCikQVMW.js";import"./useOpenInteractionType-OLHVevLc.js";import"./inertValue-NFPePxha.js";import"./useTriggerSwitchTransition-BYwE2rvf.js";import"./useAnchoredPopupScrollLock-C1hNdZdG.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C5uWBjTA.js";import"./PreviewCardPopup-l1_TSE-b.js";import"./use-group-length-DbfgGzqU.js";import"./ProxyLoader-x0ldQpUZ.js";import"./useTranslation-_i870O2S.js";import"./Typography-1etalhOi.js";import"./tooltip-ChzvZCiY.js";import"./x-xdYwOnrx.js";import"./chevron-down-CES8LEqv.js";import"./check-BYLPdD2K.js";import"./DirectionProvider-BRuorGc2.js";import"./chevron-up-C_lD-Mof.js";import"./SelectSeparator-UuDt6BS9.js";import"./ListboxSeparator-DkNDQtVh.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Uq-dWIr6.js";import"./getPseudoElementBounds-0k9IIqsQ.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DxyFqxix.js";import"./CompositeList-uqE8kar2.js";import"./useCompositeListItem-Wfsc2anJ.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-COxgCKxy.js";import"./documentation-session-BNLf9E9A.js";import"./table-BHnMzuzw.js";/* empty css                       */import"./copy-B4ZAa8dE.js";const{expect:e,userEvent:a,within:i}=__STORYBOOK_MODULE_TEST__,kt={title:"Migration audit/Token registry",id:"migration-audit-token-registry-all-tokens",component:v,tags:["autodocs"],args:{initialTier:"all"},parameters:{layout:"fullscreen",controls:{disable:!0},docs:{page:()=>C.jsx(v,{initialTier:"all"})}}},g={},p={name:"Search and category anchors",play:async({canvasElement:u})=>{const t=i(u),s=i(t.getByRole("group",{name:"Token layer"})),r=()=>u.querySelectorAll(".pf-token-registry-table tbody tr");await e(t.queryByRole("button",{name:"Previous tokens"})).not.toBeInTheDocument(),await e(t.queryByRole("button",{name:"Next tokens"})).not.toBeInTheDocument(),await e(r()).toHaveLength(n.length),await e(s.getByRole("button",{name:"All tokens"})).toHaveAttribute("aria-pressed","true");const w=i(t.getByRole("navigation",{name:"Token categories"})).getByRole("link",{name:/^Colors\s*\d+$/}),d=new Set(n.map(f));await e(t.getAllByRole("table")).toHaveLength(d.size);const l=new Map;for(const o of d){const y=t.getByRole("table",{name:o});for(const m of y.querySelectorAll("tbody [data-token-name]"))m.dataset.tokenName&&l.set(m.dataset.tokenName,o)}await e(l.size).toBe(n.length),await e(n.every(o=>l.get(o.name)===f(o))).toBe(!0);const R=[["--semantic-color-fill-default-lightest","Colors","Fill"],["--semantic-color-border-default-subtle","Colors","Border"],["--semantic-color-text-danger-darkest-themeDefault","Colors","Text"],["--semantic-color-dataviz-categorical-red","Colors","Data visualization"],["--group-menu-color-fill-selected-neutral","Colors","Fill"],["--group-input-color-fill-selected-neutral","Colors","Fill"],["--group-layout-landing-padding","Spacing","Padding"],["--group-layout-landing-gap","Spacing","Gap"],["--group-input-editor-space","Spacing","Margin"],["--semantic-font-size-tiny","Typography","Font size"],["--semantic-size-extra-small","Dimensions","Size"]];await Promise.all(R.map(async([o,y,m])=>{await e(l.get(o)).toBe(y);const T=u.querySelector(`[data-token-name="${o}"]`)?.closest("tr")?.cells[1];await e(T).toHaveTextContent(m)}));const k=w.getAttribute("href")?.slice(1);if(!k)throw new Error("Category navigation must target a section heading");await a.click(w),await e(document.getElementById(k)).toHaveFocus(),await e(r()).toHaveLength(n.length),await a.click(s.getByRole("button",{name:"Semantics"})),await e(r()).toHaveLength(n.filter(o=>o.tier==="semantic").length),await e(t.queryByRole("combobox",{name:"Mapping"})).not.toBeInTheDocument();const B=t.getByRole("textbox",{name:"Search tokens"});await a.click(B),await a.paste("--semantic-font-size-tiny");const b=t.getByRole("button",{name:"Inspect --semantic-font-size-tiny"}).closest("tr");if(!b)throw new Error("Expected a semantic token row");const h=i(b).getAllByRole("cell");await Promise.all([h[2],h[4]].map(o=>e(i(o).getByRole("img",{name:"Font size preview: 0.75rem"})).toBeVisible())),await a.click(s.getByRole("button",{name:"Groups"})),await e(r()).toHaveLength(n.filter(o=>o.tier==="group").length),await a.click(B),await a.paste("--group-trigger-color-fill-background"),await a.click(t.getByRole("button",{name:"Inspect --group-trigger-color-fill-background"}));const c=i(t.getByRole("complementary",{name:"Token details"})),x=z.get("--group-trigger-color-fill-background")?.semantic;if(!x)throw new Error("Trigger background must reference a canonical semantic choice");await e(c.getByRole("button",{name:x})).toBeVisible(),await e(c.getByText("Compatibility utility key")).toBeVisible(),await e(c.getByText("Existing Tailwind compatibility classes")).toBeVisible(),await e(c.getByText("bg-bg-trigger-background")).toBeVisible(),await a.clear(t.getByRole("textbox",{name:"Search tokens"})),await a.paste("no-such-source-token"),await e(t.getByText("No matching tokens")).toBeVisible(),await a.click(t.getByRole("button",{name:"Clear filters"})),await e(t.queryByText("No matching tokens")).not.toBeInTheDocument(),await a.click(s.getByRole("button",{name:"All tokens"})),await e(r()).toHaveLength(n.length)}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{}",...g.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
