import{j as m,r as d}from"./iframe-CI-6tmy7.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BJwzUU-8.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-5SkXuB0z.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-ezpW-KAG.js";import"./overlay-events-XUxaImlh.js";import"./multi-search-select-Dnj6gtz4.js";import"./field-presentation-3xDTqP3V.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-BJzFarUp.js";import"./slot-rDh10kAs.js";import"./useRender-DmLkHsaM.js";import"./useRenderElement-D4bmD4Hq.js";import"./Input-ClbTEdy2.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./useTimeout-BOmxoF2O.js";import"./useOnMount-8F79bJUE.js";import"./useSetFieldFocused-CuTDfQn7.js";import"./useBaseUiId-JGpKzFHW.js";import"./reason-parts-P3LH08wZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DiHdu5Cc.js";import"./search-Brny-Xql.js";import"./createLucideIcon-BfWibGJW.js";import"./popover-CXgmED2k.js";/* empty css                 */import"./overlay-anchored-DdnUuta6.js";import"./TooltipProvider-DHdgLXGa.js";import"./ReactStore-DDVyN-JX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DAcWubJc.js";import"./with-selector-CH0h2pxX.js";import"./FloatingRootStore-mCdpocp5.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./useTransitionStatus-Dy8URyuQ.js";import"./store-CcNt2RWb.js";import"./useValueAsRef-DEe__0RY.js";import"./safePolygon-CcZxyb1J.js";import"./useFocus-B65kpVap.js";import"./usePopupHandleStore-BZ-UbESq.js";import"./FloatingPortalLite-C7F7w10G.js";import"./usePositioner-DgWxjseL.js";import"./DirectionContext-B1Q7bkIg.js";/* empty css                            */import"./PopoverPopup-UFOU-4wa.js";import"./useButton-Ryu_4Gie.js";import"./useTriggerFocusGuards-DV55Lk0j.js";import"./useOpenInteractionType-DO7rUzhQ.js";import"./inertValue-CkrmCX4h.js";import"./useTriggerSwitchTransition-BIUIJzc5.js";import"./useAnchoredPopupScrollLock-CafLc3Xi.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ztlkMoof.js";import"./PreviewCardPopup-DPJzxsXJ.js";import"./use-group-length-FIqRZQxp.js";import"./ProxyLoader-DFMiWx6W.js";import"./useTranslation-DPA1bqGU.js";import"./Typography-DxTrQJjZ.js";import"./tooltip-DCMSDHgh.js";import"./x-CqWn0zpi.js";import"./chevron-down-DpFfu3K9.js";import"./check-D4i1A0sP.js";import"./DirectionProvider-ofOYKEOq.js";import"./chevron-up-DoYH1lBe.js";import"./SelectSeparator-B-9zUxxp.js";import"./ListboxSeparator-CUBpOAqp.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-D8Qkz5UH.js";import"./getPseudoElementBounds-D07crX52.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Bqnty30V.js";import"./CompositeList-B0Df2tzC.js";import"./useCompositeListItem-DYtC15y3.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BmBkvDRh.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
