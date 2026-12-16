import{j as m,r as d}from"./iframe-B0U7VDM3.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-D9-WX2AP.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BBTU7uh6.js";import"./index-DwrNXSD_.js";import"./index-CODxXjWr.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-MAMbrrx0.js";import"./overlay-events-EQrj8SN6.js";import"./multi-search-select-B6eigH6B.js";import"./field-presentation-oujLIjej.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-BSnA5GOK.js";import"./slot-CBedx7aD.js";import"./useRender-CXtNnCwu.js";import"./useRenderElement-B7KeiO5H.js";import"./Input-DEiA6Hef.js";import"./useIsoLayoutEffect-7LM6NWe1.js";import"./useTimeout-c9EwMmcQ.js";import"./useOnMount-DYhbhnNG.js";import"./useSetFieldFocused-7nc_2NUo.js";import"./useBaseUiId-CgR1faIP.js";import"./reason-parts-B5D2EHzm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CGVyTQZE.js";import"./search-B4OP2i4U.js";import"./createLucideIcon-Dl6ToLoB.js";import"./popover-C1h5nbJc.js";/* empty css                 */import"./overlay-anchored-j5MCR6BF.js";import"./TooltipProvider-CT0WnOVp.js";import"./ReactStore-CYLuF_4S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-yIfbcfRr.js";import"./with-selector-BzXJIVck.js";import"./FloatingRootStore-Cqtob5Eh.js";import"./useOpenChangeComplete-DYy7dPvv.js";import"./useAnimationFrame-BxVclzRw.js";import"./useTransitionStatus-AapAxqlv.js";import"./store-DpcLbiO-.js";import"./useValueAsRef-D7KRNm58.js";import"./safePolygon-DhsLfB6Z.js";import"./useFocus-Dt-yo6ri.js";import"./usePopupHandleStore-D8cjlEEe.js";import"./FloatingPortalLite-7jnK36NE.js";import"./usePositioner-D8meXAyN.js";import"./DirectionContext-B-33kExt.js";/* empty css                            */import"./PopoverPopup-BTYUQWd0.js";import"./useButton-C8kSGF5t.js";import"./useTriggerFocusGuards-BCikQVMW.js";import"./useOpenInteractionType-OLHVevLc.js";import"./inertValue-NFPePxha.js";import"./useTriggerSwitchTransition-BYwE2rvf.js";import"./useAnchoredPopupScrollLock-C1hNdZdG.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C5uWBjTA.js";import"./PreviewCardPopup-l1_TSE-b.js";import"./use-group-length-DbfgGzqU.js";import"./ProxyLoader-x0ldQpUZ.js";import"./useTranslation-_i870O2S.js";import"./Typography-1etalhOi.js";import"./tooltip-ChzvZCiY.js";import"./x-xdYwOnrx.js";import"./chevron-down-CES8LEqv.js";import"./check-BYLPdD2K.js";import"./DirectionProvider-BRuorGc2.js";import"./chevron-up-C_lD-Mof.js";import"./SelectSeparator-UuDt6BS9.js";import"./ListboxSeparator-DkNDQtVh.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Uq-dWIr6.js";import"./getPseudoElementBounds-0k9IIqsQ.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DxyFqxix.js";import"./CompositeList-uqE8kar2.js";import"./useCompositeListItem-Wfsc2anJ.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-COxgCKxy.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
