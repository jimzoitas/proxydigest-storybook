import{j as m,r as d}from"./iframe-CzpW173f.js";import{i as b}from"./input-sizes-XwbgYqup.js";/* empty css                      */import{S as w}from"./index-J_Kz8wyj.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Bw6VY6Gm.js";import"./index-CEzLPitI.js";import"./index-BIQeTK83.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DH5STwmr.js";import"./overlay-events-C8krc75d.js";import"./multi-search-select-DCZ-aSX6.js";import"./field-presentation-CohREnh3.js";import"./numeric-defaults-DiayYBSE.js";import"./command-parts-DXD56Slc.js";import"./slot-CHkpYpHz.js";import"./useRender-BIMEW8xC.js";import"./useRenderElement-CDFnWESz.js";import"./Input-BM1wtwT-.js";import"./useIsoLayoutEffect-DINw2wbv.js";import"./useTimeout-CRnBbclo.js";import"./useOnMount-DB7Wc4PX.js";import"./useLabelableId-Chx2VC6f.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CEDkNPsR.js";import"./reason-parts-Dx51_rqx.js";import"./useValueChanged-BQe0aSIf.js";import"./search-BUtOZwKi.js";import"./createLucideIcon-Dkh4xIlP.js";import"./popover-7UxLqXww.js";/* empty css                 */import"./overlay-anchored-BUhT_ugC.js";import"./TooltipProvider-DdDKmBDh.js";import"./ReactStore-CQaJgFAH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BeMVJLU-.js";import"./with-selector-DGjZVxgu.js";import"./FloatingRootStore-CVmwK-VA.js";import"./useOpenChangeComplete-B-F7-Vv6.js";import"./useAnimationFrame-Qs_UOnus.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CxlKZozH.js";import"./store-C5VXsyJu.js";import"./useValueAsRef-jLnKnzZL.js";import"./safePolygon-BYCbBMCG.js";import"./useFocus-CcEAbMt5.js";import"./usePopupHandleStore-BWr_uHnj.js";import"./FloatingPortalLite-BifSj9Rb.js";import"./usePositioner-Dcaioc86.js";import"./DirectionContext-BZAQtWcF.js";/* empty css                            */import"./PopoverPopup-jM74DldF.js";import"./useButton-C0VOfb7x.js";import"./useTriggerFocusGuards-XCveqctV.js";import"./useOpenInteractionType-CINXpXPA.js";import"./inertValue-DjEMFdnZ.js";import"./useTriggerSwitchTransition-BEqoE9Xy.js";import"./useAnchoredPopupScrollLock-DlJl78B6.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DzKpQNX0.js";import"./PreviewCardPopup-C4KvN5tv.js";import"./use-group-length-R4NklB4H.js";import"./ProxyLoader-Cix6mWWi.js";import"./useTranslation-DUNn0Exu.js";import"./Typography-Crimuj2p.js";import"./tooltip-B-ENhH5L.js";import"./x-CBCGKkmR.js";import"./chevron-down-KHXOXXo2.js";import"./check-BW1SQwf9.js";import"./DirectionProvider-B9B24ZWi.js";import"./chevron-up-CqvtStTR.js";import"./SelectSeparator-NNCOl5TF.js";import"./ListboxSeparator-CdX62DCM.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BU1Aw197.js";import"./getPseudoElementBounds-B-oS7jAd.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CgXYlhpe.js";import"./CompositeList-BWu9gb-d.js";import"./useCompositeListItem-Cxh36yN1.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-860AIiaV.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
