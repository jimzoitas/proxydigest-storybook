import{j as e}from"./iframe-Ya_vcUmk.js";import{B as d}from"./button-DGKf1C2C.js";import{C as p}from"./component-name-with-external-id-Fjo7Wyd1.js";import{S as c}from"./search-REDxTarX.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Buh2YKil.js";import"./useRender-C3DGzulm.js";import"./useRenderElement-C-I9Z3tt.js";import"./Indicator-CMHb8mzL.js";import"./cn-a2cGjBH1.js";import"./Button-DtVf97-m.js";import"./useButton-Dv6u1Fp5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect--R5XHbDZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DgamICjz.js";import"./createLucideIcon-CWjHGvYt.js";import"./Typography-BaoWkzCP.js";import"./tooltip-CZV4RVLH.js";/* empty css                 */import"./overlay-anchored-D87Y21OH.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-MeZ-ae_L.js";import"./ReactStore-BhpIo3Sj.js";import"./index-DjOr2QdZ.js";import"./index-Dgvhklnp.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DOEiWc_O.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-N3Mmt8A9.js";import"./with-selector-msyGDUf0.js";import"./FloatingRootStore-Bas10pgL.js";import"./useOpenChangeComplete-D7RLND33.js";import"./useAnimationFrame-ndeDWlh5.js";import"./useOnMount-UicvDORD.js";import"./useTimeout-DM3I7ecW.js";import"./useTransitionStatus-DfuGUkj1.js";import"./store-BC6xTmIc.js";import"./useValueAsRef-DeD2djN5.js";import"./useBaseUiId-DGLyPiXd.js";import"./safePolygon-By6qnFDQ.js";import"./useFocus-BdDb0Cw5.js";import"./usePopupHandleStore-1-wFQ6yE.js";import"./FloatingPortalLite-D2Yr6Wnj.js";import"./usePositioner-xZvSqoj0.js";import"./DirectionContext-CPrT62Ys.js";import"./as-child-button-BzRLObsk.js";import"./overlay-events-CFBoShue.js";/* empty css                            */import"./PopoverPopup-2j-B1yfz.js";import"./useTriggerFocusGuards-0eYP0kIL.js";import"./useOpenInteractionType-Dy7ksfAG.js";import"./useValueChanged-C7Se2VIl.js";import"./inertValue-Di45DeCM.js";import"./useTriggerSwitchTransition-Cu68QrPu.js";import"./useAnchoredPopupScrollLock-_sfnpePu.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CtCiQsvF.js";import"./PreviewCardPopup-DiAREfgU.js";import"./use-group-length-BwVPmBzu.js";import"./ingredientExternalId-BKbpOhI9.js";import"./constants-_pE4wszD.js";import"./useTranslation-D5mGDwTN.js";const Le={title:"Components/Data Display/Data Grid/Internals/ComponentNameWithExternalId",id:"design-system-data-table-componentnamewithexternalid",component:p,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/custom-cells/component-name-with-external-id.tsx`. Its source is `src/design-system/components/data-table/components/custom-cells/component-name-with-external-id.tsx`; the usage notes below describe the original. Renders a formula component's name with the chosen ingredient's External System ID under it (or beside it with `inline`, for the edit-mode picker button). The id shows only for a customer tenant's own ingredients (`tenantId` above the Proxy tenant), except formula-backed components which always show it. Used by the 3 ingredient cells: `src/components/proxy-reusables/table/components/custom-cells/initial-ingredient-cell.tsx`, `component-ingredient-cell.tsx` and `output-ingredient-cell.tsx`. Source: `src/components/proxy-reusables/table/components/custom-cells/component-name-with-external-id.tsx`."}}},argTypes:{name:{control:"text",description:"Denormalised component name."},externalSystemId:{control:"text",description:"`componentExternalSystemId` from the formula-component read model."},tenantId:{control:"number",description:"Owner tenant of the ingredient; the id shows only when it is above the Proxy tenant (1)."},componentType:{control:"select",options:["ingredient","formula","processing_step_output"],description:"`formula` bypasses the tenant gate."},inline:{control:"boolean",description:"Name and id side by side (edit-mode picker button)."}},args:{name:"Whole milk",externalSystemId:"MLK-0042",tenantId:42,componentType:"ingredient",inline:!1}},n={},r={args:{inline:!0},render:t=>e.jsxs(d,{variant:"outline",className:"pf-story-data-grid-component-name-with-external-id-row-frame",children:[e.jsx(p,{...t}),e.jsx(c,{})]})},o={args:{name:"Cane sugar",externalSystemId:"PF-SUG-0007",tenantId:1}},a={args:{name:"Vanilla syrup base",externalSystemId:"SYR-VAN-01",tenantId:null,componentType:"formula"}},s={args:{name:"Cocoa powder",externalSystemId:null}},i={args:{name:"Organic skimmed milk powder, low heat, 34% protein",externalSystemId:"SKM-MLK-PWDR-LH-34-0001"},render:t=>e.jsx("div",{className:"pf-story-data-grid-component-name-with-external-id-constrained-frame",children:e.jsx(p,{...t})})},m={args:{name:"Organic skimmed milk powder, low heat, 34% protein",externalSystemId:"SKM-MLK-PWDR-LH-34-0001",inline:!0},render:t=>e.jsxs(d,{variant:"outline",className:"pf-story-data-grid-component-name-with-external-id-compact-row-frame",children:[e.jsx(p,{...t}),e.jsx(c,{})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source},description:{story:"A tenant-owned ingredient in a read-mode cell: the name with a footnote id under it.",...n.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source},description:{story:"Inline layout truncates both parts instead of wrapping the picker button.",...m.parameters?.docs?.description}}};const Pe=["TenantIngredientStacked","InlineInPickerButton","ProxyIngredientHidesId","FormulaComponentAlwaysShowsId","WithoutExternalId","LongNameInNarrowCell","InlineTruncatesLongName"];export{a as FormulaComponentAlwaysShowsId,r as InlineInPickerButton,m as InlineTruncatesLongName,i as LongNameInNarrowCell,o as ProxyIngredientHidesId,n as TenantIngredientStacked,s as WithoutExternalId,Pe as __namedExportsOrder,Le as default};
