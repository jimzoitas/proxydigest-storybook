import{j as m,r as d}from"./iframe-BGrT9lZR.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DXsya88S.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CtR2KiFR.js";import"./index-vtdEDIrG.js";import"./index-BOgj4Lza.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BWrymgNx.js";import"./overlay-events-DjWGY3pA.js";import"./multi-search-select-B-IuwCeM.js";import"./field-presentation-D-hk6Rtz.js";import"./numeric-defaults-BpAJhb5R.js";import"./command-parts-CLVfooDa.js";import"./slot-BaXxA86x.js";import"./useRender-CQ3RQ_P6.js";import"./useRenderElement-J7-_XUsp.js";import"./Input-Dz9NLnIy.js";import"./useIsoLayoutEffect-B7VBsaQ3.js";import"./useTimeout-DDFQX-qs.js";import"./useOnMount-QUNqGTWE.js";import"./useLabelableId-w9pNo6SX.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BqLpP1rk.js";import"./reason-parts--5wxbEi9.js";import"./useValueChanged-28SNCFE8.js";import"./search-Bia2cmzD.js";import"./createLucideIcon-y1ESCmxp.js";import"./popover-9uJBQF3d.js";/* empty css                 */import"./overlay-anchored-0vfdGTpR.js";import"./TooltipProvider-D0exuuYD.js";import"./ReactStore-NyIDmNVt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BEgy7gra.js";import"./with-selector-B2m1xC0y.js";import"./FloatingRootStore-C5CB3yAJ.js";import"./useOpenChangeComplete-A6kGu3QE.js";import"./useAnimationFrame-2b7T2o62.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BJQ2RAW1.js";import"./store-CR3X1eyC.js";import"./useValueAsRef-5bIF4fX6.js";import"./safePolygon-CWvitoG4.js";import"./useFocus-BgANcu6J.js";import"./usePopupHandleStore-ouFs6UU4.js";import"./FloatingPortalLite-DYZHfB0g.js";import"./usePositioner-Cmbbwqdz.js";import"./DirectionContext-UGXugBhR.js";/* empty css                            */import"./PopoverPopup-ClvrWjTw.js";import"./useButton-92_jVjmt.js";import"./useTriggerFocusGuards-SEk3Uhq4.js";import"./useOpenInteractionType-BE0a9R4I.js";import"./inertValue-6Z9n_Hc3.js";import"./useTriggerSwitchTransition-CHhOJGXI.js";import"./useAnchoredPopupScrollLock-DfCAA-LC.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CMEie4Nd.js";import"./PreviewCardPopup-BKC3CcOG.js";import"./use-group-length-DkWUJGTH.js";import"./ProxyLoader-CeXroJW3.js";import"./useTranslation-CopEiDU8.js";import"./Typography-CqNERRWJ.js";import"./tooltip-DaDPtZsD.js";import"./x-Bc-ajI6q.js";import"./chevron-down-B8SLwrAS.js";import"./check-BeKF-Bsm.js";import"./DirectionProvider-DE__qhm6.js";import"./chevron-up-C3Xim652.js";import"./SelectSeparator-fyPqOHni.js";import"./ListboxSeparator-DglLB5Y0.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DxDfq-Ae.js";import"./getPseudoElementBounds-BpYUJqB8.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BPk4jFBZ.js";import"./CompositeList-DsvOtqJc.js";import"./useCompositeListItem-ClTvHp87.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-NVw0xyRH.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const oo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{s as ChooseOption,a as Disabled,p as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,oo as __namedExportsOrder,eo as default};
