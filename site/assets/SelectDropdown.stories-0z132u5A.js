import{j as m,r as d}from"./iframe-jv1RVk8K.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-5Qhrs5Na.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Bt5mod9J.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-B2j4vBTU.js";import"./overlay-events-BeEA6Z_6.js";import"./multi-search-select-Cc-kw4HR.js";import"./field-presentation-DPdnQEFz.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-DLZv70Yt.js";import"./slot-CIs6jXcg.js";import"./useRender-C0cG7R_9.js";import"./useRenderElement-DVMNZezY.js";import"./Input-ByVQwMnX.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./useTimeout-Bymt7yvz.js";import"./useOnMount-DjQ6ytR7.js";import"./useSetFieldFocused-Dcdg1QqN.js";import"./useBaseUiId-CqqwLf6j.js";import"./reason-parts-gfPtZQHB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B7EjYNKX.js";import"./search-DVm3d-dE.js";import"./createLucideIcon-SHkVSDFP.js";import"./popover-B0hAJvbG.js";/* empty css                 */import"./overlay-anchored-BPuyjdFC.js";import"./TooltipProvider-BhbiXCNk.js";import"./ReactStore-ByQkorxl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-KgqoZp0S.js";import"./with-selector-C76Ia1_3.js";import"./FloatingRootStore-C5CzSI4B.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./useAnimationFrame-B5nNrgfE.js";import"./useTransitionStatus-D1cWgm0N.js";import"./store-BLT_I0fS.js";import"./useValueAsRef-CviKAiOV.js";import"./safePolygon-DJ2vt9Sh.js";import"./useFocus-xMVWv-4d.js";import"./usePopupHandleStore-lVGm9yZ5.js";import"./FloatingPortalLite-BZ_Go5Fm.js";import"./usePositioner-CeAlwALz.js";import"./DirectionContext-CJ8f5_-p.js";/* empty css                            */import"./PopoverPopup-CXf3ab4z.js";import"./useButton-BTNRpA-9.js";import"./useTriggerFocusGuards-BtxW71lH.js";import"./useOpenInteractionType-BZEHztFK.js";import"./inertValue-Bs6y77Op.js";import"./useTriggerSwitchTransition-Cj2VUIbn.js";import"./useAnchoredPopupScrollLock-CV6Wp38e.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-g9EfOMnT.js";import"./PreviewCardPopup-BRHRk71K.js";import"./use-group-length-CmggOzYl.js";import"./ProxyLoader-BHBsYbMF.js";import"./useTranslation-DdOJ-Bzv.js";import"./Typography-BQ5Km10B.js";import"./tooltip-VIEKObbr.js";import"./x-D2GgdgO2.js";import"./chevron-down-DEK6m2aj.js";import"./check-Coq1AgQ1.js";import"./DirectionProvider-C8kw2_gb.js";import"./chevron-up-W-Xji4VY.js";import"./SelectSeparator-DLjNSNpq.js";import"./ListboxSeparator-CODxHjeZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C8426euX.js";import"./getPseudoElementBounds-4svv4H6M.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-C04gqIzQ.js";import"./CompositeList-RZDLmW8H.js";import"./useCompositeListItem-BEaXB2um.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-B010pBbu.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
