import{j as m,r as d}from"./iframe-Bh2O1w89.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-tBJWU85X.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-5CMdS1pE.js";import"./index-CFZp5eYp.js";import"./index-CsIYo0l3.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BjZwN2IX.js";import"./overlay-events-BSP1W_aF.js";import"./multi-search-select-CeQOL0mv.js";import"./field-presentation-DjlQpjLF.js";import"./numeric-defaults-RYMSUR0g.js";import"./command-parts-Dgj-gYLX.js";import"./slot-lwedfUwP.js";import"./useRender-fg4K0sho.js";import"./useRenderElement-Dnvfbt_9.js";import"./Input-DUOI1cHs.js";import"./useIsoLayoutEffect-Dnb_L8lt.js";import"./useTimeout-CH00F4E0.js";import"./useOnMount-1PPtN531.js";import"./useSetFieldFocused-KwFcTbld.js";import"./useBaseUiId-CWj62lck.js";import"./reason-parts-BD20FX2d.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BjnZnRMI.js";import"./search-DNhuCSdj.js";import"./createLucideIcon-CgQKyCtd.js";import"./popover-DZt0IEBP.js";/* empty css                 */import"./overlay-anchored-BMxeJpom.js";import"./TooltipProvider-CBcjD21v.js";import"./ReactStore-BHlkIcrZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DoDanc9w.js";import"./with-selector-CuPaWs_x.js";import"./FloatingRootStore-KU3ADvst.js";import"./useOpenChangeComplete-B4XpsXg-.js";import"./useAnimationFrame-DYP9xRPL.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DFxLnNGS.js";import"./store-E_z9qDna.js";import"./useValueAsRef-DFM8tvXY.js";import"./safePolygon-CSz-cwv5.js";import"./useFocus-B2BP7gzM.js";import"./usePopupHandleStore-OYLz2fFO.js";import"./FloatingPortalLite-CGRxBFFi.js";import"./usePositioner-BmAn400p.js";import"./DirectionContext-DT8lMqOG.js";/* empty css                            */import"./PopoverPopup-C7Mv18dB.js";import"./useButton-BuKQ89sR.js";import"./useTriggerFocusGuards-D6ByPzX4.js";import"./useOpenInteractionType-BHOq0OFA.js";import"./inertValue-BPBOGTVX.js";import"./useTriggerSwitchTransition-D2AK9JLr.js";import"./useAnchoredPopupScrollLock-6HAlMoWJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-n0oyml1Y.js";import"./PreviewCardPopup-DMUcufyu.js";import"./use-group-length-CLKPkR6c.js";import"./ProxyLoader-C8hm0ytx.js";import"./useTranslation-C5-Mih3P.js";import"./Typography-CDmi1Yp3.js";import"./tooltip-CcvIy1f5.js";import"./x-C0dRjY6i.js";import"./chevron-down-BW1UqFwo.js";import"./check-Dh8aGcdj.js";import"./DirectionProvider-Bv4cBXk-.js";import"./chevron-up-BRwYVJ7S.js";import"./SelectSeparator-B7ioNrPv.js";import"./ListboxSeparator-B_loMaVf.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CW5y6WsV.js";import"./getPseudoElementBounds-B5S5yVg7.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DfxcxB0L.js";import"./CompositeList-FzQLvtxh.js";import"./useCompositeListItem-BnyAPrrL.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CkQmD7Uf.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
