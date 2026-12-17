import{j as m,r as d}from"./iframe-8tNZV8IJ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-B31RRywL.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DjrPy0w5.js";import"./index-BF185eGC.js";import"./index-Uahv2QxO.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CRWQLPK8.js";import"./overlay-events-_uonPcM0.js";import"./multi-search-select-nALRiTyR.js";import"./field-presentation-BynUUgZI.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-B0hd-LK2.js";import"./slot-CHAyvsjJ.js";import"./useRender-C6wwvMOj.js";import"./useRenderElement-GtHj1aqf.js";import"./Input-oVe9Ajtm.js";import"./useIsoLayoutEffect-jgCkyva-.js";import"./useTimeout-B4N2b5wq.js";import"./useOnMount-B6MmVUgy.js";import"./useSetFieldFocused-BGLc2Rec.js";import"./useBaseUiId-D3pNkOp5.js";import"./reason-parts-Cov85E2v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-uttbOMba.js";import"./search-YbtqwgPR.js";import"./createLucideIcon-1Q_U0Jfj.js";import"./popover-DYUS_M58.js";/* empty css                 */import"./overlay-anchored-DR-WJRu_.js";import"./TooltipProvider-DRdS6M30.js";import"./ReactStore-BwT4M5AB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DrI51PYI.js";import"./with-selector-CmbLLg-f.js";import"./FloatingRootStore-DPh5OKxh.js";import"./useOpenChangeComplete-BQbYMbwR.js";import"./useAnimationFrame-Bmkl5miu.js";import"./useTransitionStatus-Bo_ZJ5Th.js";import"./store-BBC9MQ9Z.js";import"./useValueAsRef-ouEAwrOB.js";import"./safePolygon-Vtnds-sq.js";import"./useFocus-DVmavEY1.js";import"./usePopupHandleStore-BhwDj0Kx.js";import"./FloatingPortalLite-ColoJukl.js";import"./usePositioner-dEnW9z9o.js";import"./DirectionContext-Dwvp0TYC.js";/* empty css                            */import"./PopoverPopup-BOB7JPBZ.js";import"./useButton-DnIU5dO5.js";import"./useTriggerFocusGuards-DeKKQi9N.js";import"./useOpenInteractionType-6R1xiEIV.js";import"./inertValue-DPIwG_Iq.js";import"./useTriggerSwitchTransition-CaRLWTPa.js";import"./useAnchoredPopupScrollLock-CKQKZbjZ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B4FmVHvK.js";import"./PreviewCardPopup-BgCFHI8K.js";import"./use-group-length-C44UZ7zF.js";import"./ProxyLoader-CG1smrMj.js";import"./useTranslation-BFQraYDY.js";import"./Typography-DS37ZPB8.js";import"./tooltip-DrgUweLK.js";import"./x-l-0VL6Ri.js";import"./chevron-down-MeuRWg0T.js";import"./check-CHdgUAEW.js";import"./DirectionProvider-BVWyizfx.js";import"./chevron-up-D4KnaVi4.js";import"./SelectSeparator-DBL_n-Hi.js";import"./ListboxSeparator-Cqoucet6.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled--Xpa4s09.js";import"./getPseudoElementBounds-BdAQ6DNt.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Dgj0bhF8.js";import"./CompositeList-Bttj1zuf.js";import"./useCompositeListItem-Do23ei9r.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CWsFeGbf.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
