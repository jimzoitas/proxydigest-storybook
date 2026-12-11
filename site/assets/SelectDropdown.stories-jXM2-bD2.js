import{j as m,r as d}from"./iframe-B4BdfQBA.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-D3Db0r9Z.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-D8n6LXNV.js";import"./index-BQgveM4f.js";import"./index-50NGX1u8.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BYmGUtW1.js";import"./overlay-events-Dnx9G4pZ.js";import"./multi-search-select-BZlX00Sj.js";import"./field-presentation-DKSJ0htR.js";import"./numeric-defaults-ob1_9KxY.js";import"./command-parts-BB56Ow5R.js";import"./slot-C11MaB_Z.js";import"./useRender-DsPS58qr.js";import"./useRenderElement-CVxfnyqj.js";import"./Input-fWKypYGv.js";import"./useIsoLayoutEffect-BJpzyjzQ.js";import"./useTimeout-C6gdyq4Y.js";import"./useOnMount-CW3Z-NzT.js";import"./useSetFieldFocused-D-IUPadv.js";import"./useBaseUiId-BAnFmaxP.js";import"./reason-parts-B6X2HZDO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DPB-_xZE.js";import"./search-Cd7ARy4J.js";import"./createLucideIcon-CzMKIvx-.js";import"./popover-CTpS0fDz.js";/* empty css                 */import"./overlay-anchored-Da3wggcb.js";import"./TooltipProvider-D-amBeZO.js";import"./ReactStore-DptVFu7N.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cbp8w16m.js";import"./with-selector-DwY8Qywx.js";import"./FloatingRootStore-D5beu6rf.js";import"./useOpenChangeComplete-CI5Ki2y6.js";import"./useAnimationFrame-B676us_p.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cr1CCw_v.js";import"./store-DZUCtK3p.js";import"./useValueAsRef-ClK0uMSB.js";import"./safePolygon-CQghGnZj.js";import"./useFocus-CeALA_ca.js";import"./usePopupHandleStore-msGkTmz3.js";import"./FloatingPortalLite-V8rLXEWN.js";import"./usePositioner-VC6oJMLL.js";import"./DirectionContext-Cse_7v6S.js";/* empty css                            */import"./PopoverPopup-CdoDWsKA.js";import"./useButton-ESafTFuD.js";import"./useTriggerFocusGuards-BkIyHNMB.js";import"./useOpenInteractionType-DKKuKR8H.js";import"./inertValue-DNRjN2_8.js";import"./useTriggerSwitchTransition-CqoZ_UVF.js";import"./useAnchoredPopupScrollLock-DDQZ7-eF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BL1zyjEU.js";import"./PreviewCardPopup-DIdBDttR.js";import"./use-group-length-qO0rJQK_.js";import"./ProxyLoader-NXWUS18k.js";import"./useTranslation-CmnMyrv7.js";import"./Typography-Cjcy9Tb7.js";import"./tooltip-DfyoKsg4.js";import"./x-DMb8dTV9.js";import"./chevron-down-DEQqAdOO.js";import"./check-CLOgDAO5.js";import"./DirectionProvider-BXxYZjQp.js";import"./chevron-up-Cx2u2m8i.js";import"./SelectSeparator-BWUe5PCD.js";import"./ListboxSeparator-VxJjLsE0.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-zlDllrPw.js";import"./getPseudoElementBounds-A85vY0od.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-C1HkpAHK.js";import"./CompositeList-szyfOID_.js";import"./useCompositeListItem-MN-W6qhh.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Dq6I5Gxz.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
