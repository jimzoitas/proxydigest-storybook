import{j as m,r as d}from"./iframe-_56X44Hs.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BTEkug4y.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BzPl3sJn.js";import"./index-DGhs7yDi.js";import"./index-VeCSKjXa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BqMbgzhs.js";import"./overlay-events-GoUfqAPT.js";import"./multi-search-select-CKTElgk1.js";import"./field-presentation-BnB5_9Rj.js";import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-CKebj5Kr.js";import"./slot-C7xIrYtu.js";import"./useRender-CKPx4Mo2.js";import"./useRenderElement-CciWZo2i.js";import"./Input-CWYuFWCC.js";import"./useIsoLayoutEffect-Da_oLy_c.js";import"./useTimeout--C7fZTn_.js";import"./useOnMount-ClkAGJZC.js";import"./useLabelableId-C2AKgklG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-zgs9yxdm.js";import"./reason-parts-DurYuqzJ.js";import"./useValueChanged-HEK9YlTT.js";import"./search-BbsBAcBJ.js";import"./createLucideIcon-7ScmQdiu.js";import"./popover-C4Lp66Ds.js";/* empty css                 */import"./overlay-anchored-BsuD_CYm.js";import"./TooltipProvider-CXTiPFR2.js";import"./ReactStore-eHXzSb3z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CPMcSHv5.js";import"./with-selector-DfPJafmd.js";import"./FloatingRootStore-BRHKexKJ.js";import"./useOpenChangeComplete-VP6subOx.js";import"./useAnimationFrame-BiNgyYES.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQgP_OjF.js";import"./store-zbUAYGh1.js";import"./useValueAsRef-9rKS0uL_.js";import"./safePolygon-Ds_rrs1q.js";import"./useFocus-BbZrdfp5.js";import"./usePopupHandleStore-OpmqdgWh.js";import"./FloatingPortalLite-CIEH7z7H.js";import"./usePositioner-WSIrxdQK.js";import"./DirectionContext-BSTFnwRP.js";/* empty css                            */import"./PopoverPopup-DlhuC5sL.js";import"./useButton-B7kTyOtu.js";import"./useTriggerFocusGuards-BJBXi-x4.js";import"./useOpenInteractionType-luVucKG8.js";import"./inertValue-BiaxdMnb.js";import"./useTriggerSwitchTransition-CFQotKzh.js";import"./useAnchoredPopupScrollLock-Bgnut9fU.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-_ksP5ewP.js";import"./PreviewCardPopup-BK-TkrDN.js";import"./use-group-length-1kZ0DaOY.js";import"./ProxyLoader-CeoOsVBb.js";import"./useTranslation-BE2yY5cV.js";import"./Typography-D2vqCMzG.js";import"./tooltip-CI4Cy1RW.js";import"./x-DrXJhQKW.js";import"./chevron-down-DWjHUuAg.js";import"./check-rZtBOOdX.js";import"./DirectionProvider-DHPBPENE.js";import"./chevron-up-DUsITAcb.js";import"./SelectSeparator-B7E31GOJ.js";import"./ListboxSeparator-C5_8QaqU.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BU8eHQBn.js";import"./getPseudoElementBounds-B0FU7V8q.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Cf8rIKo6.js";import"./CompositeList-CvwKzuOM.js";import"./useCompositeListItem-CjvWyHrm.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BG_Z59u8.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
