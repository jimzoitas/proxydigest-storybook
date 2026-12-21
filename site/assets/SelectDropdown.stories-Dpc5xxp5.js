import{j as m,r as d}from"./iframe-e4GkndCw.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DvGDcKv3.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-QXaDKXHM.js";import"./index-BrUW40lK.js";import"./index-y0pqZEJY.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BeWgBCUP.js";import"./overlay-events-BK8Y_NnK.js";import"./multi-search-select-CdofQnkK.js";import"./field-presentation-DCzw0O0B.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-E3kUIarj.js";import"./slot-B1wocYn3.js";import"./useRender-Dcr7145s.js";import"./useRenderElement-CIorEerc.js";import"./Input-B5TImH9f.js";import"./useIsoLayoutEffect-eQlzcyxz.js";import"./useTimeout-D1mTJjOu.js";import"./useOnMount-B1gzZUP7.js";import"./useSetFieldFocused-DbcHdtq0.js";import"./useBaseUiId-CL5lvkCs.js";import"./reason-parts-CdR_ojJS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-kH9dhgK5.js";import"./search-DDxKU0qW.js";import"./createLucideIcon-Zgh6Z72Q.js";import"./popover-Ds_ekoUv.js";/* empty css                 */import"./overlay-anchored-Cv9Yy-5a.js";import"./TooltipProvider-DuF8dQDr.js";import"./ReactStore-CqRh0BzA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-44864n22.js";import"./with-selector-DhD6NOJ8.js";import"./FloatingRootStore-BT8ANM8k.js";import"./useOpenChangeComplete-Dew7RMG-.js";import"./useAnimationFrame-CcxU5xID.js";import"./useTransitionStatus-ACFbRIoP.js";import"./store-BNKNej4X.js";import"./useValueAsRef-5aIXhhS9.js";import"./safePolygon-CLyXM2LM.js";import"./useFocus-Cpp3CRHv.js";import"./usePopupHandleStore-Og020DOz.js";import"./FloatingPortalLite-DnJhP3_o.js";import"./usePositioner-DhGL-nnj.js";import"./DirectionContext-BjWJHpT0.js";/* empty css                            */import"./PopoverPopup-VwmVCUxG.js";import"./useButton-Cu4NxQw5.js";import"./useTriggerFocusGuards-UYIZoHsx.js";import"./useOpenInteractionType-CmqERKIh.js";import"./inertValue-BjTa_FpR.js";import"./useTriggerSwitchTransition-DH04dQ7t.js";import"./useAnchoredPopupScrollLock-CULL6EoY.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Cvb1KjoM.js";import"./PreviewCardPopup-BIFWVAds.js";import"./use-group-length-Ded0gxNf.js";import"./ProxyLoader-CyK6AFWm.js";import"./useTranslation-CI8gkVlD.js";import"./Typography-BhrQ5rKz.js";import"./tooltip-V44I-02F.js";import"./x-Bq5xXUQV.js";import"./chevron-down-DKId3sxL.js";import"./check--0k_saeu.js";import"./DirectionProvider-BqdpCZbm.js";import"./chevron-up-CS-L7FP9.js";import"./SelectSeparator-C9c2DcGp.js";import"./ListboxSeparator-DIXrbim8.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-0Olj_Yfb.js";import"./getPseudoElementBounds-BCwzD5ad.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-jrsWKUn4.js";import"./CompositeList-CB1qCOGs.js";import"./useCompositeListItem-BCg0Z4Vw.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-B47OFtia.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
