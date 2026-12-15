import{j as m,r as d}from"./iframe-s0aXOyGa.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Hx16frjr.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CuUV-QzT.js";import"./index-DXvvVb4M.js";import"./index-7AsDh9KP.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DegUXcMs.js";import"./overlay-events-Buc75QKg.js";import"./multi-search-select-JPBKvLxR.js";import"./field-presentation--fcALgre.js";import"./numeric-defaults-DQKumqOc.js";import"./command-parts-BuQS413c.js";import"./slot-CtcfsGYX.js";import"./useRender-BGf7BM8w.js";import"./useRenderElement-eKtv2XOk.js";import"./Input-LVN9zhZR.js";import"./useIsoLayoutEffect-D8bKmNwY.js";import"./useTimeout-CMWV3kfb.js";import"./useOnMount-FUZjrhRB.js";import"./useSetFieldFocused-cp78KfDI.js";import"./useBaseUiId-cydhWesF.js";import"./reason-parts-7M7vSnFK.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C0C-CI90.js";import"./search-BB8v-Z4B.js";import"./createLucideIcon-CNdy6lwZ.js";import"./popover-CCowjWY6.js";/* empty css                 */import"./overlay-anchored-CC6Hu5TG.js";import"./TooltipProvider-CyqX8u2a.js";import"./ReactStore-COIWVoUF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DS9ywOk1.js";import"./with-selector-CJtrlWbp.js";import"./FloatingRootStore-C9HqdBWg.js";import"./useOpenChangeComplete-_KfR50d9.js";import"./useAnimationFrame-2YZ3o4py.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cq59CUAE.js";import"./store-1DBvrw29.js";import"./useValueAsRef-xkGhhc4t.js";import"./safePolygon-_EdP64VE.js";import"./useFocus-eKrrJ1xd.js";import"./usePopupHandleStore-CSbYezSx.js";import"./FloatingPortalLite-CC0-bAS1.js";import"./usePositioner-yIYLBoX3.js";import"./DirectionContext-Cds2vXuv.js";/* empty css                            */import"./PopoverPopup-CV8rI-TC.js";import"./useButton-X21k1q-e.js";import"./useTriggerFocusGuards-DOi_FWLa.js";import"./useOpenInteractionType-BNVe_Dpx.js";import"./inertValue-DGsSJVuq.js";import"./useTriggerSwitchTransition-D_0greTy.js";import"./useAnchoredPopupScrollLock-zABrTGnP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D92puhkf.js";import"./PreviewCardPopup-BchRDPSC.js";import"./use-group-length-DJ6abP-W.js";import"./ProxyLoader-BwoI9gaq.js";import"./useTranslation-CeJjWQ-b.js";import"./Typography-FAtjW1fQ.js";import"./tooltip-D8Od0W72.js";import"./x-D9W4TENx.js";import"./chevron-down-Diey5L-K.js";import"./check-DsK6ZZhw.js";import"./DirectionProvider-CfdKMb4j.js";import"./chevron-up-f83X6lOW.js";import"./SelectSeparator-Bk4b5xg-.js";import"./ListboxSeparator-BtxX5jOM.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cq0C4lvv.js";import"./getPseudoElementBounds-BvQWCWfN.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Daa2CaK8.js";import"./CompositeList-MNlTAJnD.js";import"./useCompositeListItem-CRbieUFt.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-P3oS7VM-.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
