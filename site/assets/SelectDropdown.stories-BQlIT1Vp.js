import{j as m,r as d}from"./iframe-BLEXnZ4p.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DusYhZ3v.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CEAgJQWw.js";import"./index-Cxzh7Uxy.js";import"./index-BoNUMCKl.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CAC6bepb.js";import"./overlay-events-Cienz6RY.js";import"./multi-search-select-CFj9FwXt.js";import"./field-presentation-iufDw3-c.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-C9CsqPNg.js";import"./slot-C8ArcKp8.js";import"./useRender-BkQ3DGo7.js";import"./useRenderElement-D2Vb2fDE.js";import"./Input-CcBTCIn5.js";import"./useIsoLayoutEffect-Cs5u0Wjd.js";import"./useTimeout-C6jTxYxE.js";import"./useOnMount-DP-AgE6d.js";import"./useSetFieldFocused-Bup9c6iG.js";import"./useBaseUiId-8-qrmCK3.js";import"./reason-parts-CTB8kWYV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-D6ezTF-O.js";import"./search-DQgjt-RO.js";import"./createLucideIcon-BcDaq1cy.js";import"./popover-DQREiUdU.js";/* empty css                 */import"./overlay-anchored-C6-1_4WK.js";import"./TooltipProvider-DLZDZJPS.js";import"./ReactStore-VluJMXxH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CQmItOW6.js";import"./with-selector-BEZpxDv5.js";import"./FloatingRootStore-BWWfJmBg.js";import"./useOpenChangeComplete-CN9kEMpc.js";import"./useAnimationFrame-9eLdIaUA.js";import"./useTransitionStatus-KbsvHnLf.js";import"./store-DAfHVHAT.js";import"./useValueAsRef-DIxLXpZL.js";import"./safePolygon-eCJA8h72.js";import"./useFocus-Dmm1AGoT.js";import"./usePopupHandleStore-910Mejwa.js";import"./FloatingPortalLite-sJA_DRNN.js";import"./usePositioner-CqVOMerc.js";import"./DirectionContext-DHbJEhKG.js";/* empty css                            */import"./PopoverPopup-DofBfWSy.js";import"./useButton-BqyVzk3K.js";import"./useTriggerFocusGuards-D3znLw80.js";import"./useOpenInteractionType-CPaTixCT.js";import"./inertValue-BU9QWpPn.js";import"./useTriggerSwitchTransition-Bpy5UKUu.js";import"./useAnchoredPopupScrollLock-CN5YHBUA.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D-piLdxR.js";import"./PreviewCardPopup-DaQz1AhI.js";import"./use-group-length-DgJGlzZr.js";import"./ProxyLoader-CZu-JzOb.js";import"./useTranslation-BG52I7pp.js";import"./Typography-Bj1u4GuN.js";import"./tooltip-D8BNfpJf.js";import"./x-Hv8b_BkT.js";import"./chevron-down-BQkezuRz.js";import"./check-C_gRs_Ly.js";import"./DirectionProvider-9NrdNCtp.js";import"./chevron-up-y5nn1Tk-.js";import"./SelectSeparator-cKu_iUYM.js";import"./ListboxSeparator-Ci0pFUMa.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-xuQ9tzpT.js";import"./getPseudoElementBounds-KDPSYErU.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-qWGy1Vpt.js";import"./CompositeList-BWqmD0eQ.js";import"./useCompositeListItem-BUn3hdZj.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-vhl9jNX2.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
