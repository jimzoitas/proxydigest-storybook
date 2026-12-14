import{j as m,r as d}from"./iframe-BaLKXTVZ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Bg4adZTL.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-_tnH3hBI.js";import"./index-BJYDNYpJ.js";import"./index-Br2N4uY4.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BRaJkXM5.js";import"./overlay-events-BmoaQhMf.js";import"./multi-search-select-BdZIZdxm.js";import"./field-presentation-DDWwBHbW.js";import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-CSYxss6N.js";import"./slot-Bs3gdIOy.js";import"./useRender-o7cvgOlP.js";import"./useRenderElement-DAEH321m.js";import"./Input-DlxCFueT.js";import"./useIsoLayoutEffect-C6mWaHgt.js";import"./useTimeout-Cl7n1FGb.js";import"./useOnMount-CcAT8FYF.js";import"./useSetFieldFocused-DDM0Stcp.js";import"./useBaseUiId-CDQFHEGJ.js";import"./reason-parts-C-b8wyME.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DBQCBTJI.js";import"./search-b6pa4NjM.js";import"./createLucideIcon-DNtxnA9F.js";import"./popover-D8xNuN3d.js";/* empty css                 */import"./overlay-anchored-BtgyVylC.js";import"./TooltipProvider-DG4KLwwF.js";import"./ReactStore-usIxXWEr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DKOM7p2G.js";import"./with-selector-ClWjYI3R.js";import"./FloatingRootStore-gPLiuk2V.js";import"./useOpenChangeComplete-fLRC01VO.js";import"./useAnimationFrame-B_VK79Jr.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CLJOv6ZZ.js";import"./store-D-ey7KI0.js";import"./useValueAsRef-LzBOYc3a.js";import"./safePolygon-Ddrgy5sc.js";import"./useFocus-BYFBkbqC.js";import"./usePopupHandleStore-_vXMp92a.js";import"./FloatingPortalLite-CqBjlaBj.js";import"./usePositioner-cskJTQPz.js";import"./DirectionContext-DtHgm1Oz.js";/* empty css                            */import"./PopoverPopup-CyxHzk18.js";import"./useButton-4nJwHHGe.js";import"./useTriggerFocusGuards-1FE1DkFb.js";import"./useOpenInteractionType-r5bWtnQh.js";import"./inertValue-NJw3_b3K.js";import"./useTriggerSwitchTransition-WZ8_fuAX.js";import"./useAnchoredPopupScrollLock-FFng4Ity.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BlWZcWLR.js";import"./PreviewCardPopup-ZMVC2bTf.js";import"./use-group-length-BSKxsxdC.js";import"./ProxyLoader-BbC74K5j.js";import"./useTranslation-1QZ8CRX8.js";import"./Typography-Cc6ekKQn.js";import"./tooltip-DPTwCYTS.js";import"./x-Dag6_9tZ.js";import"./chevron-down-BjwREyWe.js";import"./check-DGoJPAKZ.js";import"./DirectionProvider-CQNXaKXH.js";import"./chevron-up-CywyHbLb.js";import"./SelectSeparator-CHrz0w3s.js";import"./ListboxSeparator-ijGSgpkG.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-JgfR-dV3.js";import"./getPseudoElementBounds-AGmewIRo.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Cmg4TMpM.js";import"./CompositeList-DtLmCvaP.js";import"./useCompositeListItem-B2dRk4LA.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CJYytQhu.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
