import{j as m,r as d}from"./iframe-9vHCk13H.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DPawruUz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BGr6A1jz.js";import"./index-CGT1Q1B9.js";import"./index-By3fwoPL.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CDoEiJtk.js";import"./overlay-events-B-WPAND6.js";import"./multi-search-select-D5vIO7uo.js";import"./field-presentation-Dm4iESp0.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-CoWAIdBh.js";import"./slot-CCdUBxXx.js";import"./useRender-CDvbVw0Z.js";import"./useRenderElement-CEoqrs7D.js";import"./Input-B4UE9x3X.js";import"./useIsoLayoutEffect-CQrBOO-Q.js";import"./useTimeout-DAEBCcX4.js";import"./useOnMount-CajhSXcq.js";import"./useSetFieldFocused-B8oNLkpy.js";import"./useBaseUiId-D55QBif9.js";import"./reason-parts-B1ItN28o.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CPcEdqBt.js";import"./search-D2ZBNR-q.js";import"./createLucideIcon-A_HrEFZl.js";import"./popover-BDWa8LBA.js";/* empty css                 */import"./overlay-anchored-BJktcco9.js";import"./TooltipProvider-DXJ0kxbL.js";import"./ReactStore--AQB8Cjh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B3ojhhau.js";import"./with-selector-BUdXvU-T.js";import"./FloatingRootStore-Dc7dV7XM.js";import"./useOpenChangeComplete-CwmywebT.js";import"./useAnimationFrame-DWeSlrue.js";import"./useTransitionStatus-lrg2kPqL.js";import"./store-Cw5y7qy9.js";import"./useValueAsRef-DOs59A7I.js";import"./safePolygon-BTkWxA3y.js";import"./useFocus-D0UKeb47.js";import"./usePopupHandleStore-BmObOjAk.js";import"./FloatingPortalLite-CW617Qqm.js";import"./usePositioner-OW3Ekg1f.js";import"./DirectionContext-C9my5kYy.js";/* empty css                            */import"./PopoverPopup-BxLxQHmm.js";import"./useButton-E6VPrajO.js";import"./useTriggerFocusGuards-UfFBiHV_.js";import"./useOpenInteractionType-CxGPxqUU.js";import"./inertValue-Bpexw030.js";import"./useTriggerSwitchTransition-BZD1Xj5_.js";import"./useAnchoredPopupScrollLock-DqMKukz3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CmtvOZQJ.js";import"./PreviewCardPopup-t8UyU8QY.js";import"./use-group-length-BDOmD_uz.js";import"./ProxyLoader-DtlP_Rsb.js";import"./useTranslation-BV3drZF_.js";import"./Typography-DKjtDjNe.js";import"./tooltip-CqTY4WL7.js";import"./x-DgS6NQbI.js";import"./chevron-down-EgWLvpah.js";import"./check-hhJsmQx9.js";import"./DirectionProvider-R2fmwu0H.js";import"./chevron-up-B7co3piV.js";import"./SelectSeparator-DgxVFGoE.js";import"./ListboxSeparator-CrdSP5jl.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DoF6pZFz.js";import"./getPseudoElementBounds-L-PdKoI6.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BYOlqBVy.js";import"./CompositeList-_fiyPrl8.js";import"./useCompositeListItem-WyDLOvkd.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BuY74PcA.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
