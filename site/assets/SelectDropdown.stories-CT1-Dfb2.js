import{j as m,r as d}from"./iframe-C0bvcu5-.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Ct3vzYrM.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BvPoA6EG.js";import"./index-BsYJxw-U.js";import"./index-DA-P1CVm.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-r1ewFOpt.js";import"./overlay-events-DMtksgIi.js";import"./multi-search-select-D6CBbYbZ.js";import"./field-presentation-C0SYD0Y5.js";import"./numeric-defaults-wITmVIrV.js";import"./command-parts-BYygmaFg.js";import"./slot-BkrYB7KU.js";import"./useRender-CUmWKEfo.js";import"./useRenderElement-C2gk2x9g.js";import"./Input-DbdvMJy6.js";import"./useIsoLayoutEffect-BVewgFmZ.js";import"./useTimeout-CBUbJ5Vp.js";import"./useOnMount-DELtq7Qa.js";import"./useSetFieldFocused-B0xvmruU.js";import"./useBaseUiId-CMEm2ptJ.js";import"./reason-parts-CrEA8qA-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-KnxDNrtE.js";import"./search-BWTp9i2R.js";import"./createLucideIcon-DMzETc0P.js";import"./popover-C4VCs3h_.js";/* empty css                 */import"./overlay-anchored-DrHnP5pe.js";import"./TooltipProvider-Bqj1OQSz.js";import"./ReactStore-CKKiWn-K.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-2VbyoRbP.js";import"./with-selector-BGN-894B.js";import"./FloatingRootStore-0_wDsPUn.js";import"./useOpenChangeComplete-Dcs8PMF0.js";import"./useAnimationFrame-bVAcItaH.js";import"./useTransitionStatus-oLds7LT1.js";import"./store-BuwtRqYM.js";import"./useValueAsRef-CsMKhEen.js";import"./safePolygon-73KSv2aG.js";import"./useFocus-B34mLBJu.js";import"./usePopupHandleStore-BqUf0EJs.js";import"./FloatingPortalLite-BkQ6CMnB.js";import"./usePositioner-Dqz-Kduu.js";import"./DirectionContext-cKO4YBU6.js";/* empty css                            */import"./PopoverPopup-D2AL_IPI.js";import"./useButton-DLSAiVHl.js";import"./useTriggerFocusGuards-CXeIj73Y.js";import"./useOpenInteractionType-e1f8aXsf.js";import"./inertValue-BShNnttv.js";import"./useTriggerSwitchTransition-CSUh0uAH.js";import"./useAnchoredPopupScrollLock-DzGioaOr.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dt210IFC.js";import"./PreviewCardPopup-D3LiVj2B.js";import"./use-group-length-z0EL9b0t.js";import"./ProxyLoader-CQn02L2_.js";import"./useTranslation-BnhhVv9e.js";import"./Typography-B4I64p-N.js";import"./tooltip-BqqMB7Ch.js";import"./x-pvhrTLwD.js";import"./chevron-down-xlZP7CLH.js";import"./check-_xkggLkQ.js";import"./DirectionProvider-DzozJK-B.js";import"./chevron-up-BW4n7E3i.js";import"./SelectSeparator-DOygOXOU.js";import"./ListboxSeparator-BRYGtTGo.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-H2B-rUBO.js";import"./getPseudoElementBounds-ayGkbrX3.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-D5ZjfKaN.js";import"./CompositeList-BQ-Vqrh-.js";import"./useCompositeListItem-6eQDQR8h.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-ysOaad6A.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
