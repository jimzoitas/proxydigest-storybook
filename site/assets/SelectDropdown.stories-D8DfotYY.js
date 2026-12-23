import{j as m,r as d}from"./iframe-CW8N-ZDm.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-SOQJYy4X.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-C6g7fxLw.js";import"./index-CXoLH3X3.js";import"./index-D7x_xPnY.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-D0dsfaF4.js";import"./overlay-events-iQw7wGr9.js";import"./multi-search-select-iMnb_1W6.js";import"./field-presentation-D1pjxssZ.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-BWfY-Izl.js";import"./slot-CPl3nq6z.js";import"./useRender-1NdiA3-x.js";import"./useRenderElement-BJKRzlYf.js";import"./Input-C2DvGM9z.js";import"./useIsoLayoutEffect-CR0RURkk.js";import"./useTimeout-DXq4-qQ9.js";import"./useOnMount-C6NUBQeL.js";import"./useSetFieldFocused-BvsJ1p_s.js";import"./useBaseUiId-wGG5l8Ls.js";import"./reason-parts-Cg-S9_s3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B3VxAVkT.js";import"./search-BJkFb1vL.js";import"./createLucideIcon-DDD8KkRr.js";import"./popover-j1iV9hlv.js";/* empty css                 */import"./overlay-anchored-DBy9mw5r.js";import"./TooltipProvider-BevGyewk.js";import"./ReactStore-C-A2caCO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Ge6leiZY.js";import"./with-selector-C95GG46C.js";import"./FloatingRootStore-COmg76_y.js";import"./useOpenChangeComplete-Pw57b6t0.js";import"./useAnimationFrame-Dky7cEq1.js";import"./useTransitionStatus-BXIBLmGE.js";import"./store-BRRSGkP8.js";import"./useValueAsRef-DaIpz7dg.js";import"./safePolygon-DymZ6iq9.js";import"./useFocus-CuKOBHuF.js";import"./usePopupHandleStore-BqqJcEqo.js";import"./FloatingPortalLite-BCuhYcAJ.js";import"./usePositioner-7Qf8HLZb.js";import"./DirectionContext-D35RZei5.js";/* empty css                            */import"./PopoverPopup-BpgUphct.js";import"./useButton-D5jCTVYw.js";import"./useTriggerFocusGuards-BlIknYSr.js";import"./useOpenInteractionType-Cv3tsY4x.js";import"./inertValue-Cd50due_.js";import"./useTriggerSwitchTransition-C_16HJtq.js";import"./useAnchoredPopupScrollLock-BK_ROZhS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Cv-ubsaE.js";import"./PreviewCardPopup-DqDNG0GM.js";import"./use-group-length-SWHxKxJz.js";import"./ProxyLoader-DzysqLN3.js";import"./useTranslation-CAml8r8M.js";import"./Typography-DK92YhJI.js";import"./tooltip-BMXvCJyL.js";import"./x-DkFJ1CPL.js";import"./chevron-down-BMdPNhNC.js";import"./check-Dhs-2EiB.js";import"./DirectionProvider-QFqM5_fK.js";import"./chevron-up-DMIQ5-xh.js";import"./SelectSeparator-dPE93Iea.js";import"./ListboxSeparator-C5J3_Cpn.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DEu62Bkw.js";import"./getPseudoElementBounds-BQ3wBE3s.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CxcXOhPC.js";import"./CompositeList-BLuupnBu.js";import"./useCompositeListItem-Td_M91aD.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-S0y_zFW1.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
