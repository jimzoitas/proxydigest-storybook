import{j as m,r as d}from"./iframe--tQF9L0Q.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BngyhY1e.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Ds3AiP8D.js";import"./index-DtGGPHrH.js";import"./index-DJPCl39Z.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BRIK1qJO.js";import"./overlay-events-M_UiAYJI.js";import"./multi-search-select-CuFeDW1S.js";import"./field-presentation-dj5vZy7o.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-BK7E3iVa.js";import"./slot-DmU2S21H.js";import"./useRender-D4ymGN2Y.js";import"./useRenderElement-DoyzuBCm.js";import"./Input-lZy4iBap.js";import"./useIsoLayoutEffect-CECrRE43.js";import"./useTimeout-BVc6vdA_.js";import"./useOnMount-cEvhoCqE.js";import"./useSetFieldFocused-dV8nFdqz.js";import"./useBaseUiId-k_fz_SQe.js";import"./reason-parts-WXlEnI3Y.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DeYQTMtY.js";import"./search-B2OhFs8l.js";import"./createLucideIcon-uVY4LbOK.js";import"./popover-5VSTCTYf.js";/* empty css                 */import"./overlay-anchored-CAgGehdj.js";import"./TooltipProvider-CaKY2so7.js";import"./ReactStore-DTLGyVN7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BabQ5pPe.js";import"./with-selector-D8DC32LS.js";import"./FloatingRootStore-B7dpRLTW.js";import"./useOpenChangeComplete-DdfLAuKw.js";import"./useAnimationFrame-DUdnO0Ie.js";import"./useTransitionStatus-B48Rk3-o.js";import"./store-D2E6d0Z0.js";import"./useValueAsRef-BtZ-J0NF.js";import"./safePolygon-BEMCFqYs.js";import"./useFocus-8NhVPH34.js";import"./usePopupHandleStore-CPkV9M5j.js";import"./FloatingPortalLite-N2EMdS9x.js";import"./usePositioner-CBe7j8oy.js";import"./DirectionContext-xm8TjQ1k.js";/* empty css                            */import"./PopoverPopup-sTdw_RLl.js";import"./useButton-CfoydsCM.js";import"./useTriggerFocusGuards-C2OuZgtC.js";import"./useOpenInteractionType-SNoeGs7C.js";import"./inertValue-B2aEd7f7.js";import"./useTriggerSwitchTransition-DM_zOmpz.js";import"./useAnchoredPopupScrollLock-Bjpp85eN.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BuAIxtHf.js";import"./PreviewCardPopup-C0PjLTXM.js";import"./use-group-length-BRptrIju.js";import"./ProxyLoader-CjiKW1c8.js";import"./useTranslation-R5E1Yrpi.js";import"./Typography-bStY9ZgJ.js";import"./tooltip-Cm1yyG1t.js";import"./x-ezQOg0rp.js";import"./chevron-down-Hz9BIsUJ.js";import"./check-Bh9CgBNs.js";import"./DirectionProvider-CbbrPKUs.js";import"./chevron-up-BbUJi0R0.js";import"./SelectSeparator-tX5PLxg8.js";import"./ListboxSeparator-ncz1ITOG.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BqbDyJmB.js";import"./getPseudoElementBounds-wvzkYD47.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CVBzYAS9.js";import"./CompositeList-YGM_Qnxx.js";import"./useCompositeListItem-BJPWc04z.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C3ntsGVc.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
