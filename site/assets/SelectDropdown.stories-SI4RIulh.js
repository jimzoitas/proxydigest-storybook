import{j as m,r as d}from"./iframe-kaZhZ5kv.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BdiA62vg.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Du1EUWAD.js";import"./index-BlLHzIUY.js";import"./index-DY7IXam_.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BpnISe3u.js";import"./overlay-events-uTTJX4RI.js";import"./multi-search-select-DAWJLA_P.js";import"./field-presentation-CvWfVoi_.js";import"./numeric-defaults-C-yACbsU.js";import"./command-parts-aSDM7Joz.js";import"./slot-7rVgp6SF.js";import"./useRender-B8p5yt7V.js";import"./useRenderElement-CSKvWshP.js";import"./Input-BGB1xG06.js";import"./useIsoLayoutEffect-0aoN1t2m.js";import"./useTimeout-B_Q0RS63.js";import"./useOnMount-D5XuR2U_.js";import"./useSetFieldFocused-Cvp_oTS-.js";import"./useBaseUiId-DrzR6nNk.js";import"./reason-parts-Cm2WIaOq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CNQ9MUsP.js";import"./search-CP_MKB0W.js";import"./createLucideIcon-DVygHP9j.js";import"./popover-CD68Dbu_.js";/* empty css                 */import"./overlay-anchored-CTikkWYl.js";import"./TooltipProvider-BiQ3_0W0.js";import"./ReactStore-Cmes05aP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B0dbtYlY.js";import"./with-selector-DAT0GCuc.js";import"./FloatingRootStore-BeKZlcvr.js";import"./useOpenChangeComplete-CZ6CLb8K.js";import"./useAnimationFrame-DQgg7rGz.js";import"./useTransitionStatus-C45S3bye.js";import"./store-D0kUV3qM.js";import"./useValueAsRef-BA5wy_DM.js";import"./safePolygon-Zp5Vbfbr.js";import"./useFocus-B0le0Bf-.js";import"./usePopupHandleStore-Q633bILy.js";import"./FloatingPortalLite-ofUyJKYf.js";import"./usePositioner-CSieijFO.js";import"./DirectionContext-CC6y-viV.js";/* empty css                            */import"./PopoverPopup-D7XGalDH.js";import"./useButton-YAJ49N8-.js";import"./useTriggerFocusGuards-DZaJqIJV.js";import"./useOpenInteractionType-ClX69CMY.js";import"./inertValue-BadOCdgS.js";import"./useTriggerSwitchTransition-BcfqXweE.js";import"./useAnchoredPopupScrollLock-fLUprwce.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BT8lbxBl.js";import"./PreviewCardPopup-CnKQOM38.js";import"./use-group-length-Bm9pidVs.js";import"./ProxyLoader-yPZwRi3n.js";import"./useTranslation-FfabEu5S.js";import"./Typography-B23AT_Xx.js";import"./tooltip-BG03vBcB.js";import"./x-ObXBXy1s.js";import"./chevron-down-BfdS_nPo.js";import"./check-BfLn9z0E.js";import"./DirectionProvider-shFZg3-F.js";import"./chevron-up-DtUQOCzJ.js";import"./SelectSeparator-Bn5RylO9.js";import"./ListboxSeparator-XY2-MzLs.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-rBQP8T81.js";import"./getPseudoElementBounds-gYFrx39j.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-I15HqbJ8.js";import"./CompositeList-BDtKgTYV.js";import"./useCompositeListItem-zVU09y-E.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-lBf75_os.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
