import{j as m,r as d}from"./iframe-q0WhMuJd.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BT1PRr_4.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DUHEPs4S.js";import"./index-CQNygJfV.js";import"./index-BM6qMXs5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-C8Sq_Q2s.js";import"./overlay-events-bXr20kjv.js";import"./multi-search-select-BNI9N2SU.js";import"./field-presentation-m-wEsW1b.js";import"./numeric-defaults-DQKumqOc.js";import"./command-parts-Cx6sG0v1.js";import"./slot-CklJry_t.js";import"./useRender-ppjRKn2R.js";import"./useRenderElement-BNez6mGm.js";import"./Input-CBqSCnrE.js";import"./useIsoLayoutEffect-ZAIUo9gj.js";import"./useTimeout-h-atwNiu.js";import"./useOnMount-D_fyzMOM.js";import"./useSetFieldFocused-Bx3ybpUn.js";import"./useBaseUiId-Ba44lrUY.js";import"./reason-parts-BApRw-7F.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B-E6eZMM.js";import"./search-BNtVKwbW.js";import"./createLucideIcon-B6Bqyevd.js";import"./popover-DWpJkn1O.js";/* empty css                 */import"./overlay-anchored-CznevVtV.js";import"./TooltipProvider-zX93iRbG.js";import"./ReactStore-BndZaRuA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-aUSE7rvp.js";import"./with-selector-DekU50WY.js";import"./FloatingRootStore-DDVu3xzn.js";import"./useOpenChangeComplete-DFI2w5Ja.js";import"./useAnimationFrame-BMx7XtIl.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BCZCHHV2.js";import"./store-CIOaRZ9Q.js";import"./useValueAsRef-DqQEw2Jk.js";import"./safePolygon-C89XfYZP.js";import"./useFocus-BLaI9yyM.js";import"./usePopupHandleStore-CvsGHaDY.js";import"./FloatingPortalLite-P6RY5toE.js";import"./usePositioner-BYu3euXx.js";import"./DirectionContext-kptREd4i.js";/* empty css                            */import"./PopoverPopup-DzhuZWny.js";import"./useButton-BE9lIOfk.js";import"./useTriggerFocusGuards-PKv1Fg0U.js";import"./useOpenInteractionType-C67Z91u4.js";import"./inertValue-DxQrpCx0.js";import"./useTriggerSwitchTransition-eJUJqGRg.js";import"./useAnchoredPopupScrollLock-BaJL8unI.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DztKt7Xx.js";import"./PreviewCardPopup-BLfk-go0.js";import"./use-group-length-CKEw6p3c.js";import"./ProxyLoader-Dg2s7aD_.js";import"./useTranslation-Chm3IC9c.js";import"./Typography-p7YweJux.js";import"./tooltip-BEzEo37V.js";import"./x-D2ISoifC.js";import"./chevron-down-ClV1moSk.js";import"./check-BM14j_Kz.js";import"./DirectionProvider-DE22rPVp.js";import"./chevron-up-CBM211nX.js";import"./SelectSeparator-D79YCOck.js";import"./ListboxSeparator-QOJN4tEY.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DeuBmxKT.js";import"./getPseudoElementBounds-DN3l4xGR.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CQY55PrG.js";import"./CompositeList-lisMs2Xt.js";import"./useCompositeListItem-C_eY4fSd.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CY5wIhVJ.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
