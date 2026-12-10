import{j as m,r as d}from"./iframe-CdpVN9wH.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Bhk4XhsI.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BM11te1q.js";import"./index-JkNnwkWU.js";import"./index-xvxIdIPZ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-wm3voJ7D.js";import"./overlay-events-Ku8BozZk.js";import"./multi-search-select-CJ2XMvlJ.js";import"./field-presentation-Bm2kWgyi.js";import"./numeric-defaults-CEb0hA8-.js";import"./command-parts-CrEUSFPt.js";import"./slot-BR2Y4127.js";import"./useRender-D9vzExTY.js";import"./useRenderElement-DBh3SJYf.js";import"./Input-BIoHpo62.js";import"./useIsoLayoutEffect-BtsMIpbh.js";import"./useTimeout-C1EDdKq2.js";import"./useOnMount-wFzcsaiJ.js";import"./useLabelableId-BsncNcIY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-C5fFcxg3.js";import"./reason-parts-DttQ9hEZ.js";import"./useValueChanged-Cz6Ylfos.js";import"./search-C1vZOXvs.js";import"./createLucideIcon-Bx4kiNr9.js";import"./popover-D3D-3e4n.js";/* empty css                 */import"./overlay-anchored-rfsaiIe4.js";import"./TooltipProvider-CPnZ5CCh.js";import"./ReactStore-CQ2Sutuq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-uOuTYgPb.js";import"./with-selector-pwXqxR0h.js";import"./FloatingRootStore-Bu9MN2yG.js";import"./useOpenChangeComplete-Dte5zK-w.js";import"./useAnimationFrame-B1dn9ajy.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DHSE8NxT.js";import"./store-Cr95grbr.js";import"./useValueAsRef-BSIW5xxb.js";import"./safePolygon-DWwbCXne.js";import"./useFocus-NaxlxxIK.js";import"./usePopupHandleStore-DYxiH2o4.js";import"./FloatingPortalLite-LNUAdHXG.js";import"./usePositioner-w21v98PR.js";import"./DirectionContext-HpO7snNv.js";/* empty css                            */import"./PopoverPopup-CgrF81to.js";import"./useButton-Z0J-omoZ.js";import"./useTriggerFocusGuards-BNuFX2M0.js";import"./useOpenInteractionType-DUm0Ygqz.js";import"./inertValue-DnvTc3gj.js";import"./useTriggerSwitchTransition-D_ljWNSg.js";import"./useAnchoredPopupScrollLock-OzKVSOcJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-kEBoZwxY.js";import"./PreviewCardPopup-Drj3UAmw.js";import"./use-group-length-RyObVpr4.js";import"./ProxyLoader-dC0VlCbk.js";import"./useTranslation-DcHzkT0v.js";import"./Typography-cE8A4gBk.js";import"./tooltip-DfIGnCyU.js";import"./x-BhcWQb1K.js";import"./chevron-down-DwJ2gbCu.js";import"./check-Dy5TuOf6.js";import"./DirectionProvider-BiXagK2z.js";import"./chevron-up-fIBxFfwN.js";import"./SelectSeparator-CvNt9e78.js";import"./ListboxSeparator-D66w93NM.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CEKJdWer.js";import"./getPseudoElementBounds-z0GpxId6.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-C9fR0n-R.js";import"./CompositeList-aa20UpiI.js";import"./useCompositeListItem-BVsp4Fzc.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Dek65IBd.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
