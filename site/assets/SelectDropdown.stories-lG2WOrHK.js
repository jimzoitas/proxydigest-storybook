import{j as m,r as d}from"./iframe-D1XMXMVg.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-QBcE1L2I.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-C_rBe6eM.js";import"./index-DAK15BAv.js";import"./index-Dgx1e_AB.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-JY1yNjS6.js";import"./overlay-events-Bphp2aY6.js";import"./multi-search-select-D75KVl6b.js";import"./field-presentation-k_GN-DFD.js";import"./numeric-defaults-wITmVIrV.js";import"./command-parts-ikJN-fyA.js";import"./slot-BIbB64vR.js";import"./useRender-Dg6aJJUH.js";import"./useRenderElement-CzH-KrP4.js";import"./Input-CI8reYkH.js";import"./useIsoLayoutEffect-Dl40CZxV.js";import"./useTimeout-COq3hpn1.js";import"./useOnMount-C9eVuHz_.js";import"./useSetFieldFocused-BFqP-FIh.js";import"./useBaseUiId-BDcu4irX.js";import"./reason-parts-D9EROIDD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DFdzJ76l.js";import"./search-V5NJhcG4.js";import"./createLucideIcon-C-nU_vCi.js";import"./popover-sfpoDd9M.js";/* empty css                 */import"./overlay-anchored-Bv_8eOmF.js";import"./TooltipProvider-BTRaANBh.js";import"./ReactStore-jRRQ5eer.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIJpsEso.js";import"./with-selector-DnKtfJPV.js";import"./FloatingRootStore-DLqzrfba.js";import"./useOpenChangeComplete-D_avQWjo.js";import"./useAnimationFrame-R6obB7eH.js";import"./useTransitionStatus-BGY2iiZ7.js";import"./store-wdEjx9Hz.js";import"./useValueAsRef-CqCOhiDR.js";import"./safePolygon-CBUAyNpU.js";import"./useFocus-WlOstvRH.js";import"./usePopupHandleStore-CpN6HX14.js";import"./FloatingPortalLite-Dusu2bd0.js";import"./usePositioner-Fs68_IoH.js";import"./DirectionContext-DPIK-gxx.js";/* empty css                            */import"./PopoverPopup-ElYPHggP.js";import"./useButton-BeMChHjb.js";import"./useTriggerFocusGuards-BgVR1Wyg.js";import"./useOpenInteractionType-Cp8Vjric.js";import"./inertValue-BQtA9PrR.js";import"./useTriggerSwitchTransition-C8v3C1U1.js";import"./useAnchoredPopupScrollLock-BbVaQhoo.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-HJMCx8YT.js";import"./PreviewCardPopup-Cbf8hKBl.js";import"./use-group-length-DHNtdqQ8.js";import"./ProxyLoader-Tn6VgIdY.js";import"./useTranslation-I92LU7vS.js";import"./Typography-Bz_2Wh4D.js";import"./tooltip-DiR47bbB.js";import"./x-CTnaI4JO.js";import"./chevron-down-DIBg7XUh.js";import"./check-CgYmc2N3.js";import"./DirectionProvider-C1aG5Nq4.js";import"./chevron-up-DpDjY4wY.js";import"./SelectSeparator-DvCdxABe.js";import"./ListboxSeparator-CqIcP3j-.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cto9HiPD.js";import"./getPseudoElementBounds-Dpwqcajg.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-C0ygxMTN.js";import"./CompositeList-Dht8C_Na.js";import"./useCompositeListItem-C4nRMwV4.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CouDNz3u.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
