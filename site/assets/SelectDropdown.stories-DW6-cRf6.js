import{j as m,r as d}from"./iframe-B7IXMWwg.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BJFc4Qyu.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CAR1kglq.js";import"./index-Bq5H0S8f.js";import"./index-CMbNDnbA.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BMnh2rLI.js";import"./overlay-events-nx_zyjr6.js";import"./multi-search-select-YlzAjspm.js";import"./field-presentation-CRR2ti7i.js";import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-Cky1hlLY.js";import"./slot-CCPaPu1y.js";import"./useRender-CO_zsSq4.js";import"./useRenderElement-CqUEyVHp.js";import"./Input-94NlDD3c.js";import"./useIsoLayoutEffect-Dz4mrs7I.js";import"./useTimeout-mrhg2LMr.js";import"./useOnMount-B6H1YElu.js";import"./useLabelableId-hx31X1sR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CZXOX6yR.js";import"./reason-parts-DfEDQ4pH.js";import"./useValueChanged-DgNTcbeq.js";import"./search-CShjsMF-.js";import"./createLucideIcon-BasYUFmS.js";import"./popover-CUZC0-Bd.js";/* empty css                 */import"./overlay-anchored-Dmvq4kHd.js";import"./TooltipProvider-BYF_FbCe.js";import"./ReactStore-BeAJZISV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DDv5TfVw.js";import"./with-selector-CTXqf21p.js";import"./FloatingRootStore-tfsrM9_y.js";import"./useOpenChangeComplete-BA6poHOd.js";import"./useAnimationFrame-A0KrBL7n.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CCn15hfg.js";import"./store-B98-6tlw.js";import"./useValueAsRef-CWQE_d3t.js";import"./safePolygon-ClMAk9t7.js";import"./useFocus-B4Uiz2DC.js";import"./usePopupHandleStore-CQCOiGMH.js";import"./FloatingPortalLite-B8bQKbM0.js";import"./usePositioner-B147A8Ii.js";import"./DirectionContext-Dc4Jy2Ff.js";/* empty css                            */import"./PopoverPopup-BXPt0MpT.js";import"./useButton-BjxGNfbt.js";import"./useTriggerFocusGuards-CQGYni5L.js";import"./useOpenInteractionType-BsRzFlAH.js";import"./inertValue-C4lxd5IC.js";import"./useTriggerSwitchTransition-8Ro3kQvs.js";import"./useAnchoredPopupScrollLock-XDnOOSfx.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DSsqTgBz.js";import"./PreviewCardPopup-D7NVAAOE.js";import"./use-group-length-DUwYE6aj.js";import"./ProxyLoader-C14ypgLX.js";import"./useTranslation-CIkD-zo7.js";import"./Typography-CkP2Mxe0.js";import"./tooltip-CLCqt0Xj.js";import"./x-BrTvOrfR.js";import"./chevron-down-BpU-ijxo.js";import"./check-qw--Dt8h.js";import"./DirectionProvider-Bs7L9ykq.js";import"./chevron-up-56Egx9Jr.js";import"./SelectSeparator-DkSWobOn.js";import"./ListboxSeparator-D_Mv3suH.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CZbdfj3R.js";import"./getPseudoElementBounds-CPmFVMGq.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BPmB1AeR.js";import"./CompositeList-Wxg_CY4c.js";import"./useCompositeListItem-Dlj0qHb9.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DJPcUyVj.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
