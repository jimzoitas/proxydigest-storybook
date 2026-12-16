import{j as m,r as d}from"./iframe-BCOvUPOl.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Bl98YjY3.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BTznqACC.js";import"./index-HMjhDYT-.js";import"./index-Kd67dJ_k.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BlpFGoug.js";import"./overlay-events-Cb5Rl2Cp.js";import"./multi-search-select-BSET84fY.js";import"./field-presentation-CdKMi1uH.js";import"./numeric-defaults-Vreoz46H.js";import"./command-parts-DByF91bP.js";import"./slot-Di6MeGLa.js";import"./useRender-B1h87hwA.js";import"./useRenderElement-D4mjL44Y.js";import"./Input-BdlsUKcd.js";import"./useIsoLayoutEffect-BfeeZ0cz.js";import"./useTimeout-DnLln9hq.js";import"./useOnMount-DQ-4ceYv.js";import"./useSetFieldFocused-CM3A66CC.js";import"./useBaseUiId-GDb0csOU.js";import"./reason-parts-D2wh1ym1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-OfWcxJeF.js";import"./search-C_XKEPkV.js";import"./createLucideIcon-DSRp39It.js";import"./popover-CCEGWfPo.js";/* empty css                 */import"./overlay-anchored-DogfLQOx.js";import"./TooltipProvider-BrtEjF58.js";import"./ReactStore-hRAimSMX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CVN2T5VX.js";import"./with-selector-Cmy6GW9-.js";import"./FloatingRootStore-ZsRmaBrF.js";import"./useOpenChangeComplete-CuKiJsiB.js";import"./useAnimationFrame-BzniOIrg.js";import"./useTransitionStatus-CndqyST6.js";import"./store-jqR0BDrY.js";import"./useValueAsRef-Dqk9hudp.js";import"./safePolygon-x0r725IX.js";import"./useFocus-_virB6tS.js";import"./usePopupHandleStore-DApf2zSB.js";import"./FloatingPortalLite-CvZ_relB.js";import"./usePositioner-BZXEpORW.js";import"./DirectionContext-C-jqksko.js";/* empty css                            */import"./PopoverPopup-BjBKHCBn.js";import"./useButton-ZppoeupD.js";import"./useTriggerFocusGuards-BO0gXX5M.js";import"./useOpenInteractionType-qLOkdt5g.js";import"./inertValue-E96W_XNT.js";import"./useTriggerSwitchTransition-Cn8g0r_V.js";import"./useAnchoredPopupScrollLock-DCxz05Tu.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CkyCxEEu.js";import"./PreviewCardPopup-CCZUcUV1.js";import"./use-group-length-D3tN4HAo.js";import"./ProxyLoader-D98-t02r.js";import"./useTranslation-C8aTydDf.js";import"./Typography-DSZWJPBy.js";import"./tooltip-BYsIAG_V.js";import"./x-CP0rXdUY.js";import"./chevron-down-DEQ83j-b.js";import"./check-BTjvPWuW.js";import"./DirectionProvider-DUX89slw.js";import"./chevron-up-CQhzBpiJ.js";import"./SelectSeparator-y57UFDLK.js";import"./ListboxSeparator-DP1o1I7x.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B_gp5-_e.js";import"./getPseudoElementBounds-CMYgGh-Q.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CfvqLdzM.js";import"./CompositeList-qVwAY8dS.js";import"./useCompositeListItem-DTWsQI9f.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-gaqKq--L.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
