import{j as m,r as d}from"./iframe-D4Z_QVOC.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CdJRBqwX.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-D4dzOu8O.js";import"./index-CTjm8N94.js";import"./index-CF6xIeiT.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DA3gc127.js";import"./overlay-events-CbbQyqfI.js";import"./multi-search-select-DkDrbXjq.js";import"./field-presentation-CTtHjfw6.js";import"./numeric-defaults-RYMSUR0g.js";import"./command-parts-CTho9go3.js";import"./slot-C_e7S_P8.js";import"./useRender-DYCvlQVo.js";import"./useRenderElement-DVXTYfHt.js";import"./Input-NDX95GgE.js";import"./useIsoLayoutEffect-ad5M-GzO.js";import"./useTimeout-BuYKcg7G.js";import"./useOnMount-BYwP8m6E.js";import"./useSetFieldFocused-BJXDANlU.js";import"./useBaseUiId-CkWcwYAh.js";import"./reason-parts-CR-pBi9O.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B2lUPDPG.js";import"./search-DD13nPyj.js";import"./createLucideIcon-0muDr7jN.js";import"./popover-rqD6_L0C.js";/* empty css                 */import"./overlay-anchored-9UAmzkEF.js";import"./TooltipProvider-pSsUf5wy.js";import"./ReactStore-zPf1nMn1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-COkd6Jbr.js";import"./with-selector-DdDHNCsu.js";import"./FloatingRootStore-Bl9MoNzA.js";import"./useOpenChangeComplete-DAApeOQq.js";import"./useAnimationFrame-BV_rAwTi.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQqR8Qdn.js";import"./store-BcLBnOlM.js";import"./useValueAsRef-CnoJ6eq3.js";import"./safePolygon-Djl-6QE9.js";import"./useFocus-DyP9rj5w.js";import"./usePopupHandleStore--yVF43V-.js";import"./FloatingPortalLite-DjJq45Xc.js";import"./usePositioner-DPldLzcN.js";import"./DirectionContext-ffBhbEfr.js";/* empty css                            */import"./PopoverPopup-DVEPH3jd.js";import"./useButton-DoVOswW6.js";import"./useTriggerFocusGuards-D3f0zYbt.js";import"./useOpenInteractionType-Bwv102aH.js";import"./inertValue-BZN1iA13.js";import"./useTriggerSwitchTransition-DZOPPchb.js";import"./useAnchoredPopupScrollLock-Bt6xfdnq.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-KOL5jl8e.js";import"./PreviewCardPopup-BgDK3F67.js";import"./use-group-length-uVb6ewd7.js";import"./ProxyLoader-Dtzdg5cp.js";import"./useTranslation-CLbHrTEI.js";import"./Typography-Cs2enovu.js";import"./tooltip-D29o5HVf.js";import"./x-BIKYojrO.js";import"./chevron-down-De4yM-hC.js";import"./check-Bc9Sezrg.js";import"./DirectionProvider-BrTiJtE0.js";import"./chevron-up-BRPXNHEn.js";import"./SelectSeparator-BE_v3idJ.js";import"./ListboxSeparator-CjS-r52q.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B9C9yobd.js";import"./getPseudoElementBounds-DNn1Kl-Z.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CkYsaj9y.js";import"./CompositeList-BWNRIClH.js";import"./useCompositeListItem-BkeLuVOP.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-LkFLh1Mq.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
