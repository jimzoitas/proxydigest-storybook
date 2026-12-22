import{j as m,r as d}from"./iframe-CdrNzxbz.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-C4P7cdvt.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Bn4cNGUf.js";import"./index-CPO8H2r3.js";import"./index-CFPugEna.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BshBAnLa.js";import"./overlay-events-BtiMOj-X.js";import"./multi-search-select-DUnTFlPd.js";import"./field-presentation-YUiGr4yw.js";import"./numeric-defaults-sbxQajHi.js";import"./command-parts-BPF57QZw.js";import"./slot-DI6Rq4VR.js";import"./useRender-CuOTp6z7.js";import"./useRenderElement-DO47HeAi.js";import"./Input-Cg_sj_LU.js";import"./useIsoLayoutEffect-sX-TpW2v.js";import"./useTimeout-Biw_-IYa.js";import"./useOnMount-BBvqt76J.js";import"./useSetFieldFocused-i_DukiX9.js";import"./useBaseUiId-BE5F3B6b.js";import"./reason-parts-CnUTA2QZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CoVnlUf6.js";import"./search-C2SdQfLF.js";import"./createLucideIcon-DHIYYEhu.js";import"./popover-B3zJDFKD.js";/* empty css                 */import"./overlay-anchored-BvobTGSs.js";import"./TooltipProvider-fcQ3xOzU.js";import"./ReactStore-DB0BKsbq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DA7PeRlh.js";import"./with-selector-BV7pvjIQ.js";import"./FloatingRootStore-DwR2RkPr.js";import"./useOpenChangeComplete-C2GINt8o.js";import"./useAnimationFrame-BobLCPCK.js";import"./useTransitionStatus-Cko40ta9.js";import"./store-8B0uVQex.js";import"./useValueAsRef-CuYQlG44.js";import"./safePolygon-Cli8lP8G.js";import"./useFocus-DmiwuYRK.js";import"./usePopupHandleStore-DJ8ehgLk.js";import"./FloatingPortalLite-CnU-FfGp.js";import"./usePositioner-5L5ONOOG.js";import"./DirectionContext-BTWO0dPR.js";/* empty css                            */import"./PopoverPopup-By1x_G9e.js";import"./useButton-DTBWTUlJ.js";import"./useTriggerFocusGuards-DONdLbJV.js";import"./useOpenInteractionType-CqURdF_M.js";import"./inertValue-Djxg7bFo.js";import"./useTriggerSwitchTransition-B-8Dt8vF.js";import"./useAnchoredPopupScrollLock-CyPDRNqY.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-TdKcmxrq.js";import"./PreviewCardPopup-Bl5xPu6t.js";import"./use-group-length-BEg2lY3l.js";import"./ProxyLoader-PHEga6zd.js";import"./useTranslation-BorcN8Pp.js";import"./Typography-C56sjhht.js";import"./tooltip-BNT4cyii.js";import"./x-sYw1Ln8L.js";import"./chevron-down-BHbv8GVs.js";import"./check-BKchNxfa.js";import"./DirectionProvider-QU_a_NcO.js";import"./chevron-up-CNVAcg7D.js";import"./SelectSeparator-ClUnJ4VT.js";import"./ListboxSeparator-wWMDoLXr.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CwyI6AtU.js";import"./getPseudoElementBounds-CIHbQGVz.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-r0jbrskL.js";import"./CompositeList-CkKTs3GC.js";import"./useCompositeListItem-TRsFRZOW.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BWC_tmrB.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    value: "review"
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "draft",
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      value: "draft",
      label: "Draft"
    }, {
      value: "review",
      label: "Ready for review"
    }]
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox"));
    const menu = within(document.body);
    await expect(await menu.findByRole("option", {
      name: "Archived"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(menu.getByRole("option", {
      name: /Ready for review/
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Selected value: review");
    await expect(canvas.getByRole("combobox")).toHaveTextContent("Ready for review");
  }
}`,...p.parameters?.docs?.source}}};const eo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{p as ChooseOption,a as Disabled,s as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,eo as __namedExportsOrder,$e as default};
