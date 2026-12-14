import{j as e}from"./iframe-C8-gJaEX.js";import{B as d}from"./button-P4nUxHTP.js";import{C as p}from"./component-name-with-external-id-BB5US67M.js";import{S as c}from"./search-DvhoEhN3.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-G-Gwi5RP.js";import"./useRender-DjXjySLk.js";import"./useRenderElement-B1a987xY.js";import"./Indicator-C8VcmaCg.js";import"./cn-a2cGjBH1.js";import"./Button-DTfcq8G5.js";import"./useButton-B-Jk93wF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DfSILjYj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BSh8P0KM.js";import"./createLucideIcon-8jEwiKCC.js";import"./Typography-DVHV6hrn.js";import"./tooltip-BDSU7Sf2.js";/* empty css                 */import"./overlay-anchored-DD8oGP7V.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-C5IA-PWR.js";import"./ReactStore-DVQ3BbnG.js";import"./index-CY1VfF92.js";import"./index-DWnbFTBu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DGgv2k_x.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-IZJcfvwc.js";import"./with-selector-BSTh95Tu.js";import"./FloatingRootStore-BcWtts7K.js";import"./useOpenChangeComplete-BYy_H8Dt.js";import"./useAnimationFrame-C91Kt0Oq.js";import"./useOnMount-DbkGkVlj.js";import"./useTimeout-x_5MXzUm.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-igc8mYTs.js";import"./store-DnEWBaYv.js";import"./useValueAsRef-Br9c4tah.js";import"./useBaseUiId-DoaJYOxc.js";import"./safePolygon-f_1AMAds.js";import"./useFocus-KjNvwvxi.js";import"./usePopupHandleStore-COrpx1j8.js";import"./FloatingPortalLite-BZZ3WTem.js";import"./usePositioner-CDN0LUUI.js";import"./DirectionContext-BNuQJnqc.js";import"./as-child-button-4wSTbuLs.js";import"./overlay-events-BlPyVoTv.js";/* empty css                            */import"./PopoverPopup-DeC5YzAm.js";import"./useTriggerFocusGuards-LmcNM_Eb.js";import"./useOpenInteractionType-CnZhw9cq.js";import"./useValueChanged-C8rstfQA.js";import"./inertValue-CKBTbzpn.js";import"./useTriggerSwitchTransition-D3EsQ8mU.js";import"./useAnchoredPopupScrollLock-zxijG4XG.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DQ-76esz.js";import"./PreviewCardPopup-9gzQCIV2.js";import"./use-group-length-CQ6LVuU9.js";import"./ingredientExternalId-BKbpOhI9.js";import"./constants-_pE4wszD.js";import"./useTranslation-HCiDiT2d.js";const Pe={title:"Components/Data Display/Data Grid/Internals/ComponentNameWithExternalId",id:"design-system-data-table-componentnamewithexternalid",component:p,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/custom-cells/component-name-with-external-id.tsx`. Its source is `src/design-system/components/data-table/components/custom-cells/component-name-with-external-id.tsx`; the usage notes below describe the original. Renders a formula component's name with the chosen ingredient's External System ID under it (or beside it with `inline`, for the edit-mode picker button). The id shows only for a customer tenant's own ingredients (`tenantId` above the Proxy tenant), except formula-backed components which always show it. Used by the 3 ingredient cells: `src/components/proxy-reusables/table/components/custom-cells/initial-ingredient-cell.tsx`, `component-ingredient-cell.tsx` and `output-ingredient-cell.tsx`. Source: `src/components/proxy-reusables/table/components/custom-cells/component-name-with-external-id.tsx`."}}},argTypes:{name:{control:"text",description:"Denormalised component name."},externalSystemId:{control:"text",description:"`componentExternalSystemId` from the formula-component read model."},tenantId:{control:"number",description:"Owner tenant of the ingredient; the id shows only when it is above the Proxy tenant (1)."},componentType:{control:"select",options:["ingredient","formula","processing_step_output"],description:"`formula` bypasses the tenant gate."},inline:{control:"boolean",description:"Name and id side by side (edit-mode picker button)."}},args:{name:"Whole milk",externalSystemId:"MLK-0042",tenantId:42,componentType:"ingredient",inline:!1}},n={},r={args:{inline:!0},render:t=>e.jsxs(d,{variant:"outline",className:"pf-story-data-grid-component-name-with-external-id-row-frame",children:[e.jsx(p,{...t}),e.jsx(c,{})]})},o={args:{name:"Cane sugar",externalSystemId:"PF-SUG-0007",tenantId:1}},a={args:{name:"Vanilla syrup base",externalSystemId:"SYR-VAN-01",tenantId:null,componentType:"formula"}},s={args:{name:"Cocoa powder",externalSystemId:null}},i={args:{name:"Organic skimmed milk powder, low heat, 34% protein",externalSystemId:"SKM-MLK-PWDR-LH-34-0001"},render:t=>e.jsx("div",{className:"pf-story-data-grid-component-name-with-external-id-constrained-frame",children:e.jsx(p,{...t})})},m={args:{name:"Organic skimmed milk powder, low heat, 34% protein",externalSystemId:"SKM-MLK-PWDR-LH-34-0001",inline:!0},render:t=>e.jsxs(d,{variant:"outline",className:"pf-story-data-grid-component-name-with-external-id-compact-row-frame",children:[e.jsx(p,{...t}),e.jsx(c,{})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source},description:{story:"A tenant-owned ingredient in a read-mode cell: the name with a footnote id under it.",...n.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true
  },
  render: args => <Button variant="outline" className="pf-story-data-grid-component-name-with-external-id-row-frame">
      <ComponentNameWithExternalId {...args} />
      <Search />
    </Button>
}`,...r.parameters?.docs?.source},description:{story:"Inside the edit-mode picker button of the ingredient cells: name and id on one line.",...r.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Cane sugar",
    externalSystemId: "PF-SUG-0007",
    tenantId: 1
  }
}`,...o.parameters?.docs?.source},description:{story:"A Proxy (global) ingredient: its id is internal, so only the name renders.",...o.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Vanilla syrup base",
    externalSystemId: "SYR-VAN-01",
    tenantId: null,
    componentType: "formula"
  }
}`,...a.parameters?.docs?.source},description:{story:"A nested formula component always shows its user-entered id, whatever the tenant.",...a.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Cocoa powder",
    externalSystemId: null
  }
}`,...s.parameters?.docs?.source},description:{story:"No id on record: name only.",...s.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Organic skimmed milk powder, low heat, 34% protein",
    externalSystemId: "SKM-MLK-PWDR-LH-34-0001"
  },
  render: args => <div className="pf-story-data-grid-component-name-with-external-id-constrained-frame">
      <ComponentNameWithExternalId {...args} />
    </div>
}`,...i.parameters?.docs?.source},description:{story:"Stacked layout breaks long names and ids inside a narrow column.",...i.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Organic skimmed milk powder, low heat, 34% protein",
    externalSystemId: "SKM-MLK-PWDR-LH-34-0001",
    inline: true
  },
  render: args => <Button variant="outline" className="pf-story-data-grid-component-name-with-external-id-compact-row-frame">
      <ComponentNameWithExternalId {...args} />
      <Search />
    </Button>
}`,...m.parameters?.docs?.source},description:{story:"Inline layout truncates both parts instead of wrapping the picker button.",...m.parameters?.docs?.description}}};const We=["TenantIngredientStacked","InlineInPickerButton","ProxyIngredientHidesId","FormulaComponentAlwaysShowsId","WithoutExternalId","LongNameInNarrowCell","InlineTruncatesLongName"];export{a as FormulaComponentAlwaysShowsId,r as InlineInPickerButton,m as InlineTruncatesLongName,i as LongNameInNarrowCell,o as ProxyIngredientHidesId,n as TenantIngredientStacked,s as WithoutExternalId,We as __namedExportsOrder,Pe as default};
