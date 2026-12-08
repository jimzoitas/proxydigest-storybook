import{j as m,r as d}from"./iframe-BOEnA8gr.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DTzAZxKy.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BAHC2SHs.js";import"./index-DYEBjiZI.js";import"./index-i-IDP5Na.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DUyBrpn_.js";import"./overlay-events-8sfj5F6A.js";import"./multi-search-select-93YRX2yO.js";import"./field-presentation-whLNgUcu.js";import"./numeric-defaults-BpAJhb5R.js";import"./command-parts-DMo4wJsw.js";import"./slot-BS3ZGA8M.js";import"./useRender-DJHiO6IK.js";import"./useRenderElement-h5BbapaA.js";import"./Input-IzYwn0QF.js";import"./useIsoLayoutEffect-D73OTnL2.js";import"./useTimeout-CnkQ_kE5.js";import"./useOnMount-BAzAr9FD.js";import"./useLabelableId-B0LLcxZP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DnvgBz_F.js";import"./reason-parts-DZtQRUWM.js";import"./useValueChanged-C9zMJjVu.js";import"./search-kAB6MrDA.js";import"./createLucideIcon-DMGx33rr.js";import"./popover-8Jymzo89.js";/* empty css                 */import"./overlay-anchored-DmJq4NJm.js";import"./TooltipProvider-BWRzSlyJ.js";import"./ReactStore-DfZQdiRv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CNLsn1mY.js";import"./with-selector-CWrHTtvp.js";import"./FloatingRootStore-BKFnX7Y7.js";import"./useOpenChangeComplete-BjDIEvIK.js";import"./useAnimationFrame-BdnlagbB.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DLmpZHM4.js";import"./store-DKGUahIN.js";import"./useValueAsRef-DRlxwPWy.js";import"./safePolygon-DAVi2MpB.js";import"./useFocus-AHB-Mrul.js";import"./usePopupHandleStore-DOF_4U4k.js";import"./FloatingPortalLite-CtunEH4o.js";import"./usePositioner-CWU_wSfq.js";import"./DirectionContext-CYXgUp6p.js";/* empty css                            */import"./PopoverPopup-D8T26ktx.js";import"./useButton-DZ9vHv8Z.js";import"./useTriggerFocusGuards-DPlAbW1e.js";import"./useOpenInteractionType-hXqyQp1l.js";import"./inertValue-DYuFePXx.js";import"./useTriggerSwitchTransition-BERzQFvQ.js";import"./useAnchoredPopupScrollLock-rzDUO21t.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BCULaBA8.js";import"./PreviewCardPopup-Bzdtx-xc.js";import"./use-group-length-C56Ny6CO.js";import"./ProxyLoader-DlJL-2lj.js";import"./useTranslation-LFNquzw6.js";import"./Typography-BWOr5O72.js";import"./tooltip-BrL4oC4B.js";import"./x-BpE6lfdF.js";import"./chevron-down-Cgew-SUt.js";import"./check-D0Ey9qcS.js";import"./DirectionProvider-DBix9GAN.js";import"./chevron-up-CJCn3NSM.js";import"./SelectSeparator-CEQ7JNTl.js";import"./ListboxSeparator-CZ_90RWB.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-0yufnSq-.js";import"./getPseudoElementBounds-Bm7pdfIp.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BXTCM-32.js";import"./CompositeList-BEEwGSE_.js";import"./useCompositeListItem-ePRC34sN.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DzXAnzy0.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
