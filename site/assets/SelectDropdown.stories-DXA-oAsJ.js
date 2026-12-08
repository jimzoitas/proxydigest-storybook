import{j as m,r as d}from"./iframe-BpxSNXQT.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Cfm4lc37.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DIZ5EkX8.js";import"./index-DmhWoqyk.js";import"./index-m89MAQQK.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CTP-7PDq.js";import"./overlay-events-BHlGXUuM.js";import"./multi-search-select-OcoIU_2d.js";import"./field-presentation-DQ6w8-mr.js";import"./numeric-defaults-BpAJhb5R.js";import"./command-parts-D4uq7vlt.js";import"./slot-BfVraWn5.js";import"./useRender-Dw_dWoCy.js";import"./useRenderElement-CGZ87hWy.js";import"./Input-BxOkDmdm.js";import"./useIsoLayoutEffect-BJw6S96n.js";import"./useTimeout-CsJyzOQ2.js";import"./useOnMount-C5ZXo0Bq.js";import"./useLabelableId-BxXaSlhl.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-_JTArf0L.js";import"./reason-parts-C0n-s-0x.js";import"./useValueChanged-CdUjMCT8.js";import"./search-723NLehQ.js";import"./createLucideIcon-BylC0M_6.js";import"./popover-nL_L4mUh.js";/* empty css                 */import"./overlay-anchored-B-_8F0xh.js";import"./TooltipProvider-5orTJ1ZA.js";import"./ReactStore-Buf1Tid8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DSEutR6f.js";import"./with-selector-BgzkUca2.js";import"./FloatingRootStore-CoqoZcJf.js";import"./useOpenChangeComplete-CZh81ZkJ.js";import"./useAnimationFrame-Bli3zfnv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BKLD2Kqr.js";import"./store-Cj29hcZT.js";import"./useValueAsRef-dOjnuUFR.js";import"./safePolygon-Dn8OyZ-c.js";import"./useFocus-BK5dQJaL.js";import"./usePopupHandleStore-DTUnkvuR.js";import"./FloatingPortalLite-oh7qJayn.js";import"./usePositioner-DqwQV4rT.js";import"./DirectionContext-B4RKPy2U.js";/* empty css                            */import"./PopoverPopup-RHy2kXSo.js";import"./useButton-DFnQYdAn.js";import"./useTriggerFocusGuards-DhWiZq5m.js";import"./useOpenInteractionType-DFOpZIGY.js";import"./inertValue-Brx5O4FU.js";import"./useTriggerSwitchTransition-DKLYcWpy.js";import"./useAnchoredPopupScrollLock-DtKRXKc_.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CPKIbBWt.js";import"./PreviewCardPopup-CFLAPaWZ.js";import"./use-group-length-waUaL0Mk.js";import"./ProxyLoader-DsEFdsDQ.js";import"./useTranslation-CN1HLCgM.js";import"./Typography-DyBK1T1O.js";import"./tooltip-WnyUsUF-.js";import"./x-VbXfY3CF.js";import"./chevron-down-6Agat3rB.js";import"./check-CbqxQP5u.js";import"./DirectionProvider-COLpajG8.js";import"./chevron-up-CSbHf88e.js";import"./SelectSeparator-7sjA2fyU.js";import"./ListboxSeparator-J3jbloLa.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cy_yzwO9.js";import"./getPseudoElementBounds-BcWJ3ts8.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CIZGxVcz.js";import"./CompositeList-A4nMQDND.js";import"./useCompositeListItem-VX1eimuj.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C7AegbJ_.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
