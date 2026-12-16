import{j as m,r as d}from"./iframe-LvhQ-Ljz.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CVBA0Ck7.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DUowd-NJ.js";import"./index-BVSZ3BIk.js";import"./index-BmX17Zaj.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-C-kke3X6.js";import"./overlay-events-DVIPtNex.js";import"./multi-search-select-D2wl6RvW.js";import"./field-presentation-BYegcnIQ.js";import"./numeric-defaults-Vreoz46H.js";import"./command-parts-BvghzPcS.js";import"./slot-Mi23Mh03.js";import"./useRender-DAlI6t-g.js";import"./useRenderElement-DWUvH-Wq.js";import"./Input-B0n6ugF_.js";import"./useIsoLayoutEffect-CdD0lDKr.js";import"./useTimeout-Csaq6gQA.js";import"./useOnMount-Dbjru2o-.js";import"./useSetFieldFocused-CRl26_sa.js";import"./useBaseUiId-BjE6VLrH.js";import"./reason-parts-DjyAcbdF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BBBvr8R_.js";import"./search-BkotpWbs.js";import"./createLucideIcon-C_HGOirT.js";import"./popover-BJ9tWM0T.js";/* empty css                 */import"./overlay-anchored-Cr94Jp0Q.js";import"./TooltipProvider-D9Y8hDAG.js";import"./ReactStore-BamzmmU8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-s0iSb3EB.js";import"./with-selector-TaRwhdYY.js";import"./FloatingRootStore-DjIRDxQS.js";import"./useOpenChangeComplete-33QetNxe.js";import"./useAnimationFrame-Dxj_AVRJ.js";import"./useTransitionStatus-DXd6SBNQ.js";import"./store-Cb8Jm9dM.js";import"./useValueAsRef-CkF8og6z.js";import"./safePolygon-DF_QhJsj.js";import"./useFocus-DfnBcW_L.js";import"./usePopupHandleStore-Bm8BgKB-.js";import"./FloatingPortalLite-CLX1gsVW.js";import"./usePositioner-BnvtDyD_.js";import"./DirectionContext-DLF9lphr.js";/* empty css                            */import"./PopoverPopup-B4mlPbeO.js";import"./useButton-CdWcE-8X.js";import"./useTriggerFocusGuards-BT9TwDJV.js";import"./useOpenInteractionType-DZQsHJ1I.js";import"./inertValue-CfV4F-mQ.js";import"./useTriggerSwitchTransition-Bi_1jayG.js";import"./useAnchoredPopupScrollLock-BiT16Cwq.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ByS932Y6.js";import"./PreviewCardPopup-CzOTEyx-.js";import"./use-group-length-CD6lUEj-.js";import"./ProxyLoader-B9pFwfd7.js";import"./useTranslation-BCK_z8A8.js";import"./Typography-BMJkkLpf.js";import"./tooltip-BWFOq2CA.js";import"./x-flZ6eQvQ.js";import"./chevron-down-DnZEeDmU.js";import"./check-CfCEo9-4.js";import"./DirectionProvider-Cl2r0-Vu.js";import"./chevron-up-BL3kE8qZ.js";import"./SelectSeparator-BOHuUz7A.js";import"./ListboxSeparator-BIv37MY7.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BkIqgEsf.js";import"./getPseudoElementBounds-yM0inkJG.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DEeRWyoV.js";import"./CompositeList-Dm_fYSD7.js";import"./useCompositeListItem-wY00cq67.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DxgGQ0gd.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
