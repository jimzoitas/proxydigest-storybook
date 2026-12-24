import{j as m,r as d}from"./iframe-BMpJfKQF.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Bjdt0Ct_.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-C_iql9xt.js";import"./index--fd1x6oB.js";import"./index-DiMbhs-C.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DZ5ndh3n.js";import"./overlay-events-CNSrVKkP.js";import"./multi-search-select-DjdU62wd.js";import"./field-presentation-BMt0UooF.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-DXIKTL-S.js";import"./slot-vK9GQ4dW.js";import"./useRender-CYZLe7Kp.js";import"./useRenderElement-DGLI-SKB.js";import"./Input-DaN8TZeI.js";import"./useIsoLayoutEffect-BNeuv6u9.js";import"./useTimeout-BcHCrjqM.js";import"./useOnMount-BrM3B32C.js";import"./useSetFieldFocused-CX6hwvHQ.js";import"./useBaseUiId-V04snBY0.js";import"./reason-parts-Dmjqc6E2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CCBmQH1G.js";import"./search-DbUNjh4I.js";import"./createLucideIcon-0xnikPJF.js";import"./popover-B1TAeqPh.js";/* empty css                 */import"./overlay-anchored-C759Ums6.js";import"./TooltipProvider-B5FcU55O.js";import"./ReactStore-1j-y28vy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Bc5ZP2r_.js";import"./with-selector-9emyR8m2.js";import"./FloatingRootStore-CP2Xf5YY.js";import"./useOpenChangeComplete-P2XnoD96.js";import"./useAnimationFrame-DZxbl1Fo.js";import"./useTransitionStatus-BvU8I1xP.js";import"./store-BadAsIvR.js";import"./useValueAsRef-C6RIse4i.js";import"./safePolygon-DzB2-bd1.js";import"./useFocus-DNg2nI3r.js";import"./usePopupHandleStore-Q5zxQ-VG.js";import"./FloatingPortalLite-DXIKcgBr.js";import"./usePositioner-KOsyxI0N.js";import"./DirectionContext-BZElKkFa.js";/* empty css                            */import"./PopoverPopup-Cq6Sv188.js";import"./useButton-D0vJOMvc.js";import"./useTriggerFocusGuards-B7j4EMKS.js";import"./useOpenInteractionType-CG8SvQhx.js";import"./inertValue-B0s7X851.js";import"./useTriggerSwitchTransition-C-DcrYL0.js";import"./useAnchoredPopupScrollLock-4UWTwLo0.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D2ZY7Je3.js";import"./PreviewCardPopup-spQC1L9E.js";import"./use-group-length-Dbq56oa5.js";import"./ProxyLoader-DuJeNwe1.js";import"./useTranslation-6-r6cgUW.js";import"./Typography-CTuc1fQj.js";import"./tooltip-BCfogdXI.js";import"./x-CeqtDx2n.js";import"./chevron-down-DHh9gPoR.js";import"./check-GWyjJljd.js";import"./DirectionProvider-Cf93IEp_.js";import"./chevron-up-1dz-QQZ7.js";import"./SelectSeparator-Diqj0VyL.js";import"./ListboxSeparator-CCy13Ucw.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BxuIqtgl.js";import"./getPseudoElementBounds-CrgPEoMp.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-dAn7e6bF.js";import"./CompositeList-5TgH7ifX.js";import"./useCompositeListItem-B61Yih1q.js";import"./clamp-DyuOe9kr.js";import"./CSPContext--M3RWxiU.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
