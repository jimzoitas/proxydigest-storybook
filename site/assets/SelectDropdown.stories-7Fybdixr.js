import{j as m,r as d}from"./iframe-DYGtioNv.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-7YwbnB6n.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-B2G21F7r.js";import"./index-CCW05IfG.js";import"./index-PRhq--oT.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BtQ8GhYB.js";import"./overlay-events-CaRYTx_d.js";import"./multi-search-select-jQq4y-OS.js";import"./field-presentation-BBwcvq7r.js";import"./numeric-defaults-RYMSUR0g.js";import"./command-parts-CmSqe2vo.js";import"./slot-DEgavJSF.js";import"./useRender-BbLL4HO0.js";import"./useRenderElement-DR3yhRnt.js";import"./Input-LOXT-S9D.js";import"./useIsoLayoutEffect-BXLmo7rr.js";import"./useTimeout-Do_ZeejS.js";import"./useOnMount-B-3VP2wt.js";import"./useSetFieldFocused-CrNVGihK.js";import"./useBaseUiId-NKF3W0KO.js";import"./reason-parts-DHJMwsQt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-MzWuq7IR.js";import"./search-CSyrYKaS.js";import"./createLucideIcon-B30igjAy.js";import"./popover-B2LGpA7Q.js";/* empty css                 */import"./overlay-anchored-D8nH3WU-.js";import"./TooltipProvider-X0oB4fQa.js";import"./ReactStore-CR3ggEkW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CGOFJCXM.js";import"./with-selector-BSskySs7.js";import"./FloatingRootStore-C3be6JX-.js";import"./useOpenChangeComplete-J8EMYJEZ.js";import"./useAnimationFrame-BSs2bGIB.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D_J_jPTp.js";import"./store-D_tAk4w5.js";import"./useValueAsRef-D7f4RCu5.js";import"./safePolygon-G0NNuTRR.js";import"./useFocus-Cr_RS8qW.js";import"./usePopupHandleStore-BUu457le.js";import"./FloatingPortalLite-DpXmVHVa.js";import"./usePositioner-BwrgRt0m.js";import"./DirectionContext-2P05GK62.js";/* empty css                            */import"./PopoverPopup-BlrWXPC_.js";import"./useButton-CZC1Taps.js";import"./useTriggerFocusGuards-DIpeFpOt.js";import"./useOpenInteractionType-Ci_5a6JB.js";import"./inertValue-GICdfivF.js";import"./useTriggerSwitchTransition-CY3XOl3_.js";import"./useAnchoredPopupScrollLock-C_KrHU0K.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-N-oV0ow1.js";import"./PreviewCardPopup-Ddp9yHC2.js";import"./use-group-length-C7bC8JFm.js";import"./ProxyLoader-DGHfCHso.js";import"./useTranslation-CKumDcMe.js";import"./Typography-Co81abdc.js";import"./tooltip-BmaNJ56p.js";import"./x-m2p9NyBC.js";import"./chevron-down-C6lFJiyr.js";import"./check-Bvi6csq7.js";import"./DirectionProvider-Cm6pEG50.js";import"./chevron-up-BR7sE5Fl.js";import"./SelectSeparator-BT4W8ftS.js";import"./ListboxSeparator-CQ5uYeNt.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CQKkEWc5.js";import"./getPseudoElementBounds-BJlTpbzW.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CRp3znBJ.js";import"./CompositeList-CHeb6D-K.js";import"./useCompositeListItem-DCSq_mVc.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BlKws8uR.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
