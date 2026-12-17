import{j as m,r as d}from"./iframe-BGrzGH8q.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Tpc0K-NW.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CbclqhKt.js";import"./index-DTyQGeuP.js";import"./index-C6L-0tFr.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Brw-3F-w.js";import"./overlay-events-D2Yuyn-p.js";import"./multi-search-select-BxDJURzB.js";import"./field-presentation-DMvzC02V.js";import"./numeric-defaults-C4vUe1JI.js";import"./command-parts-u6UfufV0.js";import"./slot-BRC0uCJj.js";import"./useRender-B6aaJ1tP.js";import"./useRenderElement-BBkIDt0X.js";import"./Input-s2DeCZnH.js";import"./useIsoLayoutEffect-CYsOOd49.js";import"./useTimeout-DcIy0l5D.js";import"./useOnMount-CIRf7aXT.js";import"./useSetFieldFocused-IzjMkRH5.js";import"./useBaseUiId-CnGNlUKN.js";import"./reason-parts-N81TDxoK.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Ba5YN2yE.js";import"./search-C6NFOoRm.js";import"./createLucideIcon-Bo6E_Hfg.js";import"./popover-Dk2b6xaf.js";/* empty css                 */import"./overlay-anchored-CcOQFdyp.js";import"./TooltipProvider-9astACDf.js";import"./ReactStore-BIDb7Pxj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1thNkoY.js";import"./with-selector-D2DMPS3T.js";import"./FloatingRootStore-DlXDNJyU.js";import"./useOpenChangeComplete-CK2SU7J3.js";import"./useAnimationFrame-Cj_KPkJJ.js";import"./useTransitionStatus-CpIyT6SW.js";import"./store-Uw5odi5y.js";import"./useValueAsRef-C3ers6P_.js";import"./safePolygon-aWU72sSx.js";import"./useFocus-8NVTu9pg.js";import"./usePopupHandleStore-CRPqOUWQ.js";import"./FloatingPortalLite-hsP3yWUj.js";import"./usePositioner-BLJLL_Dz.js";import"./DirectionContext-3Z9vzXjs.js";/* empty css                            */import"./PopoverPopup-cvPDsmDm.js";import"./useButton-DoNw6nma.js";import"./useTriggerFocusGuards-vFW9s_HT.js";import"./useOpenInteractionType-SJPfIJf9.js";import"./inertValue-CqoeDb8X.js";import"./useTriggerSwitchTransition-CcfDg1Ko.js";import"./useAnchoredPopupScrollLock-BVQWKOVu.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-8OUNb_nT.js";import"./PreviewCardPopup-CZf1n6Y7.js";import"./use-group-length-BJTygrpq.js";import"./ProxyLoader-CaXFTmLC.js";import"./useTranslation-DtR_iTWS.js";import"./Typography-nlELri7Q.js";import"./tooltip-BOzGyTF0.js";import"./x-CLJ7auEx.js";import"./chevron-down-D-RhzeD_.js";import"./check-BpCeTv2S.js";import"./DirectionProvider-CTebvzjs.js";import"./chevron-up-CS8OAh4y.js";import"./SelectSeparator-C8ylu4Rg.js";import"./ListboxSeparator-D7yyXqVB.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-b0ZehINh.js";import"./getPseudoElementBounds-Z-eUErf3.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Bvs4N6A9.js";import"./CompositeList-BFAu26g7.js";import"./useCompositeListItem-BWTvd20c.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Y_xefHhJ.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
