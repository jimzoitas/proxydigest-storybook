import{j as m,r as d}from"./iframe-Drn7hyHy.js";import{i as b}from"./input-sizes-XwbgYqup.js";/* empty css                      */import{S as w}from"./index-Bx5BbXI8.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DNJ0VkB0.js";import"./index-B5tH0gcg.js";import"./index-DnZfYlZZ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-D4T9mz-I.js";import"./overlay-events-CYr_3mVn.js";import"./multi-search-select-Bx_iybJS.js";import"./field-presentation-DML2JP5t.js";import"./numeric-defaults-DiayYBSE.js";import"./command-parts-_Z5Doxgj.js";import"./slot-C2We7RL-.js";import"./useRender-B4gyvpTx.js";import"./useRenderElement-Bg0k3Fo8.js";import"./Input-DN04U0VC.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./useTimeout-DllDLusv.js";import"./useOnMount-B0erdX5F.js";import"./useLabelableId-CnGTkd4D.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BsoioPR9.js";import"./reason-parts-C2xs1faM.js";import"./useValueChanged-CGqJW5GD.js";import"./search-DfTYP7Vp.js";import"./createLucideIcon-pBB3pTSO.js";import"./popover-D3hBUVZ8.js";/* empty css                 */import"./overlay-anchored-H0lza-n9.js";import"./TooltipProvider-DbK2Wj7L.js";import"./ReactStore-C9CS-M-B.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DWSxy1h6.js";import"./with-selector--Ab7C_OP.js";import"./FloatingRootStore-DL_sGpmT.js";import"./useOpenChangeComplete-DX24TP8j.js";import"./useAnimationFrame-DjvwBZtr.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-eNBFq3yi.js";import"./store-NsX_HItp.js";import"./useValueAsRef-BeL2Wele.js";import"./safePolygon-Lsx_vXUk.js";import"./useFocus-DRRW8BMv.js";import"./usePopupHandleStore-DAlqlCQl.js";import"./FloatingPortalLite-Buc1yqO5.js";import"./usePositioner-BOXwaOPz.js";import"./DirectionContext-C0qGcAYo.js";/* empty css                            */import"./PopoverPopup-CMe7pn-k.js";import"./useButton-DlXV7hyX.js";import"./useTriggerFocusGuards-DZwVFKja.js";import"./useOpenInteractionType-CkuY8Etk.js";import"./inertValue-B_C88sW4.js";import"./useTriggerSwitchTransition-CZGW-74V.js";import"./useAnchoredPopupScrollLock-CjYZDKiP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D5cudOx9.js";import"./PreviewCardPopup-D09lg3E6.js";import"./use-group-length-BOh_F-CN.js";import"./ProxyLoader-DzpQjrLC.js";import"./useTranslation-CVussIuC.js";import"./Typography-DmXI_RdD.js";import"./tooltip-C0uSpsvI.js";import"./x-DrQDScSi.js";import"./chevron-down-e6b0yNOH.js";import"./check-B47YBhLt.js";import"./DirectionProvider-lcJ6WTH5.js";import"./chevron-up-DHbqIrKK.js";import"./SelectSeparator-CSoP2usx.js";import"./ListboxSeparator-CH6ShAdb.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BHwh2lf9.js";import"./getPseudoElementBounds-Br7vrMx4.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-14oSc5lZ.js";import"./CompositeList-BPsyYtCC.js";import"./useCompositeListItem-DvsS0Gk2.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DvS19ctA.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
