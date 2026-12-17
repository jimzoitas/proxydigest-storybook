import{j as m,r as d}from"./iframe-tkSE8R2S.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Dd3pI6Ac.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DKBCBpdi.js";import"./index-J3pbaz_4.js";import"./index-Bi3LR-Xh.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-B62RQuji.js";import"./overlay-events-Bwpt18Vd.js";import"./multi-search-select-Bh4ZpL8v.js";import"./field-presentation-DySN5JoO.js";import"./numeric-defaults-C4vUe1JI.js";import"./command-parts-D1cKua2h.js";import"./slot-fVwPqY38.js";import"./useRender-CxPiDVZx.js";import"./useRenderElement-BmzAvjTt.js";import"./Input-BEtRFbqN.js";import"./useIsoLayoutEffect-2lx47PWU.js";import"./useTimeout-ClEssGrW.js";import"./useOnMount-aVdxNjhU.js";import"./useSetFieldFocused-F8JH5ABf.js";import"./useBaseUiId-B1vqLJrY.js";import"./reason-parts-CDEVYBDw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DlU8on5t.js";import"./search-ikzQfuwo.js";import"./createLucideIcon-CQ4B5uoQ.js";import"./popover-D7ByRi3k.js";/* empty css                 */import"./overlay-anchored-DlnT7-hf.js";import"./TooltipProvider-ARYLNEwS.js";import"./ReactStore-5DUlWmgW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-iTkmfoEE.js";import"./with-selector-BWy4DM2b.js";import"./FloatingRootStore-Cf9vtH4k.js";import"./useOpenChangeComplete-BKqPLO7I.js";import"./useAnimationFrame-lWsQjhJJ.js";import"./useTransitionStatus-DqNNCkYo.js";import"./store-C3pMpe-n.js";import"./useValueAsRef-BWTBGuur.js";import"./safePolygon-CC8xAT_0.js";import"./useFocus-Du_ZjF7u.js";import"./usePopupHandleStore-BwG6kJlt.js";import"./FloatingPortalLite-BgnvlD7g.js";import"./usePositioner-6G-dieY4.js";import"./DirectionContext-DXRsYGcm.js";/* empty css                            */import"./PopoverPopup-B6xJp2D9.js";import"./useButton-Co16DyAs.js";import"./useTriggerFocusGuards-WoOQZckD.js";import"./useOpenInteractionType-TWdx80wI.js";import"./inertValue-P89GhFlI.js";import"./useTriggerSwitchTransition-DoF9q_ee.js";import"./useAnchoredPopupScrollLock-BHUrhFdD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BLUO_OQW.js";import"./PreviewCardPopup-CxPaODGs.js";import"./use-group-length-GN6870Fp.js";import"./ProxyLoader-CrLInQ8_.js";import"./useTranslation-ia2Yn8n1.js";import"./Typography-D4KomcCF.js";import"./tooltip-BUuEQqne.js";import"./x-3ak13Jp0.js";import"./chevron-down-Clp7ViV2.js";import"./check-BXeNfEiO.js";import"./DirectionProvider-BPQjdb80.js";import"./chevron-up-DueeMgW2.js";import"./SelectSeparator-DNsKvHdu.js";import"./ListboxSeparator-T062aAhD.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-D3Q0lFcc.js";import"./getPseudoElementBounds-BCK9wFTy.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BY-XqF_-.js";import"./CompositeList-B0yUgCHw.js";import"./useCompositeListItem-BfuhGRNU.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BE08Fbz4.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
