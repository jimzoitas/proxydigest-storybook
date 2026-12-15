import{j as m,r as d}from"./iframe-DPQBYHbS.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-C1IrTlHP.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-D0ftWbRd.js";import"./index-DqjgsOZ5.js";import"./index-BXwVUhMj.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CIZP673z.js";import"./overlay-events-sOUeP5Nf.js";import"./multi-search-select-DLwDF2lI.js";import"./field-presentation-BIthlAhp.js";import"./numeric-defaults-BeRM348_.js";import"./command-parts-6-8MPtPo.js";import"./slot-C6zjB93T.js";import"./useRender-D3cwkaeR.js";import"./useRenderElement-qZWeweWk.js";import"./Input-BNkVfNSG.js";import"./useIsoLayoutEffect-D322mWzZ.js";import"./useTimeout-CCs1BOoq.js";import"./useOnMount-BEW4WygX.js";import"./useSetFieldFocused-Cmn5tRWE.js";import"./useBaseUiId-rGMvcBCx.js";import"./reason-parts-DDHw2apc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Cb_wXTrx.js";import"./search-C2CWD54y.js";import"./createLucideIcon-C57e4lWF.js";import"./popover-BzQeIjav.js";/* empty css                 */import"./overlay-anchored-DF307_MO.js";import"./TooltipProvider-CCiW8D64.js";import"./ReactStore-gcuiBSpP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cr9sL6qu.js";import"./with-selector-DZhe0Sid.js";import"./FloatingRootStore-D1idC2ml.js";import"./useOpenChangeComplete-CmvsLXTW.js";import"./useAnimationFrame-wjsbGGwh.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CRt7gWQj.js";import"./store-D0vkS8d2.js";import"./useValueAsRef-DyCRRm18.js";import"./safePolygon-DK0Oaj4M.js";import"./useFocus-CUoReag_.js";import"./usePopupHandleStore-4SqmwM2W.js";import"./FloatingPortalLite-DAmhtDjD.js";import"./usePositioner-ESg4d9HL.js";import"./DirectionContext-DK6fXPio.js";/* empty css                            */import"./PopoverPopup-CTU6p0kT.js";import"./useButton-MxsuoZcf.js";import"./useTriggerFocusGuards-BOz5I_K-.js";import"./useOpenInteractionType-B2xHwNd1.js";import"./inertValue-DwC0a_SH.js";import"./useTriggerSwitchTransition-DIkVRxnh.js";import"./useAnchoredPopupScrollLock-DqEn3KRR.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-b6EqxUjk.js";import"./PreviewCardPopup-CH4LWQpu.js";import"./use-group-length-BfrcpaLC.js";import"./ProxyLoader-gXy2UcrN.js";import"./useTranslation-C4Iz2PKQ.js";import"./Typography-C2RoKKTC.js";import"./tooltip-OxGAM-we.js";import"./x-DTczj3Od.js";import"./chevron-down-B0CjPuFG.js";import"./check-CnIjjQ2t.js";import"./DirectionProvider-D3R64SEm.js";import"./chevron-up-Dqlm6rHC.js";import"./SelectSeparator-BLe3DlaX.js";import"./ListboxSeparator-DUYP4wPD.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DzqfvdpJ.js";import"./getPseudoElementBounds-D-vTg-jT.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BQH_xHL2.js";import"./CompositeList-CUTHO7hQ.js";import"./useCompositeListItem-DwzHmvh-.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DHLKbjLV.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
