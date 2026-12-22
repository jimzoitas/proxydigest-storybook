import{j as m,r as d}from"./iframe-immX5XYj.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CH2GzNtE.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Dvlj-Pfw.js";import"./index-DBpJbEB6.js";import"./index-uJUyyLxt.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BjnUXqrc.js";import"./overlay-events-DW1lbiIB.js";import"./multi-search-select-RYi9WYRg.js";import"./field-presentation-DvYTT4lJ.js";import"./numeric-defaults-sbxQajHi.js";import"./command-parts-dUTPSvPg.js";import"./slot-CsERhBl3.js";import"./useRender-Dbr74T2c.js";import"./useRenderElement-BafIqLDt.js";import"./Input-BG2nhXpg.js";import"./useIsoLayoutEffect-4fEr3e79.js";import"./useTimeout-B5GtIAOU.js";import"./useOnMount-YfYh1iFm.js";import"./useSetFieldFocused-CYYwcy3e.js";import"./useBaseUiId-BoyN5mhH.js";import"./reason-parts-CN0CS1f1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CetZh08j.js";import"./search-ipqF4nNY.js";import"./createLucideIcon-5PtV2NKY.js";import"./popover-DdM2c_qY.js";/* empty css                 */import"./overlay-anchored-C4vYsdK5.js";import"./TooltipProvider-D8eZDz7k.js";import"./ReactStore-C1XmELXZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BKr-hdue.js";import"./with-selector-Bx7zGFyi.js";import"./FloatingRootStore-D6x1x6sP.js";import"./useOpenChangeComplete-C6_S2Bjh.js";import"./useAnimationFrame-DgRoMwr8.js";import"./useTransitionStatus-CEaqHwq2.js";import"./store-CZ0FXbv3.js";import"./useValueAsRef-jzFnt_3N.js";import"./safePolygon-x0BLhn--.js";import"./useFocus-CBOBflQQ.js";import"./usePopupHandleStore-B9ImbIMc.js";import"./FloatingPortalLite-CLHKJptn.js";import"./usePositioner-Cegw36ch.js";import"./DirectionContext-BpDjMbUI.js";/* empty css                            */import"./PopoverPopup-Bkeg1WbA.js";import"./useButton-DDSMiFMt.js";import"./useTriggerFocusGuards-gfPoOmpB.js";import"./useOpenInteractionType-DZ2-pLfx.js";import"./inertValue-BNywhKE7.js";import"./useTriggerSwitchTransition-BKdJQvaL.js";import"./useAnchoredPopupScrollLock-BDJEmZd7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CzG6owFX.js";import"./PreviewCardPopup-_GimyV1K.js";import"./use-group-length-DBASL5Y8.js";import"./ProxyLoader-CsczXz0J.js";import"./useTranslation-Db1hi92L.js";import"./Typography-DNvgxj_Y.js";import"./tooltip-Bj99w5eU.js";import"./x-BSO6ZXhI.js";import"./chevron-down-DA_cotCf.js";import"./check-DNVGChEx.js";import"./DirectionProvider-Bfc3Pm2G.js";import"./chevron-up-D4gic-N-.js";import"./SelectSeparator-fQPTZ8tV.js";import"./ListboxSeparator-IQ6Z7WfL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BGWxVOHE.js";import"./getPseudoElementBounds-DOPelKcd.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DISEq9vN.js";import"./CompositeList-lYZXTkRG.js";import"./useCompositeListItem-BPDp4TWg.js";import"./clamp-DyuOe9kr.js";import"./CSPContext--1t-az33.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
