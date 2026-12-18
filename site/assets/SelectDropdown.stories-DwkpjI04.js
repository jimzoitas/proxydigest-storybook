import{j as m,r as d}from"./iframe-D0h-Lk4s.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-atccUEuP.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DhVEoX8p.js";import"./index-DlAkHyxs.js";import"./index-D6OWfgnc.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-b8FspopS.js";import"./overlay-events-DVMEKQjZ.js";import"./multi-search-select-DDULPKLu.js";import"./field-presentation-CsEqC0Os.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-rxd01Mcj.js";import"./slot-C2LRPJ_v.js";import"./useRender-DRV-Zd3B.js";import"./useRenderElement-CcssmKdt.js";import"./Input-DHjH0MSr.js";import"./useIsoLayoutEffect-WUPvh0Ph.js";import"./useTimeout-Btor2Azf.js";import"./useOnMount-BICXmG-Z.js";import"./useSetFieldFocused-COZbJbno.js";import"./useBaseUiId-DrfP4AgD.js";import"./reason-parts-B6BVsKkQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BNMBYvk0.js";import"./search-CuCa2Ou4.js";import"./createLucideIcon-DEfDk85x.js";import"./popover-BIHagMIt.js";/* empty css                 */import"./overlay-anchored-_Nnfu-ji.js";import"./TooltipProvider-DIvrmUf8.js";import"./ReactStore-CEKYNXJ3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-jyNHmt4r.js";import"./with-selector-DVTwv6Yk.js";import"./FloatingRootStore-D3-k7Ed0.js";import"./useOpenChangeComplete-C_u2f84C.js";import"./useAnimationFrame-BPp2FDYA.js";import"./useTransitionStatus-5hb4MVmn.js";import"./store-DhY9eeRQ.js";import"./useValueAsRef-Bo2we98T.js";import"./safePolygon-D1IEBWj7.js";import"./useFocus-B7bu8aLY.js";import"./usePopupHandleStore-DvnCoRJv.js";import"./FloatingPortalLite-Dhbe8HFg.js";import"./usePositioner-AqT4RiOE.js";import"./DirectionContext-BnhcD8W2.js";/* empty css                            */import"./PopoverPopup-Bv70Fa-M.js";import"./useButton-aMJKXEgi.js";import"./useTriggerFocusGuards-BG9-8u41.js";import"./useOpenInteractionType-DPwnFgdW.js";import"./inertValue-duMP58Pc.js";import"./useTriggerSwitchTransition-dhvpGgup.js";import"./useAnchoredPopupScrollLock-CcFKzSIT.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BbCPFjgj.js";import"./PreviewCardPopup-_JhVOc5n.js";import"./use-group-length-D31aKM1A.js";import"./ProxyLoader-q7Q0ULWg.js";import"./useTranslation-C6oiz6VH.js";import"./Typography-C54Y1dLx.js";import"./tooltip-BBpQ5cyu.js";import"./x-BLRW8XXn.js";import"./chevron-down-Djy4pqhD.js";import"./check-CVOMYkmp.js";import"./DirectionProvider-C27hr8NJ.js";import"./chevron-up-BYJVou9e.js";import"./SelectSeparator-BqsnBt13.js";import"./ListboxSeparator-k0E2ttpu.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BQWaCWp_.js";import"./getPseudoElementBounds-BOoQSA5M.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DUxmc4tx.js";import"./CompositeList-C-BrJk4M.js";import"./useCompositeListItem-bDQPjaaA.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BhG1YVN9.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
