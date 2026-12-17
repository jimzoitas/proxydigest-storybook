import{j as m,r as d}from"./iframe-BO8qwF3U.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-r-wXolrn.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-C-deVfVa.js";import"./index-BmjRwF56.js";import"./index-CLQWh1hF.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-YLQOt2Yz.js";import"./overlay-events-DXf-7Cyv.js";import"./multi-search-select-CClKCdKa.js";import"./field-presentation-DqESkF7F.js";import"./numeric-defaults-C4vUe1JI.js";import"./command-parts-BuNSE_OQ.js";import"./slot-DrkhncW8.js";import"./useRender-CqLjSR56.js";import"./useRenderElement-CQTZMYhI.js";import"./Input-Dw6elduo.js";import"./useIsoLayoutEffect-CGVokDqC.js";import"./useTimeout-BOz7Mrvq.js";import"./useOnMount-v9iYAIih.js";import"./useSetFieldFocused-T2E4ZhQp.js";import"./useBaseUiId-CRMKEYDc.js";import"./reason-parts-Bnjx8ex8.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BPVPwnDN.js";import"./search-BrsdhAa1.js";import"./createLucideIcon-DBy6UvyE.js";import"./popover-1ZIpcXMj.js";/* empty css                 */import"./overlay-anchored-D-C54V76.js";import"./TooltipProvider-CCkoXjL8.js";import"./ReactStore-v6qU-lRC.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CI4ExhLb.js";import"./with-selector-92Sr4bnX.js";import"./FloatingRootStore-DvNI61_t.js";import"./useOpenChangeComplete-BjNp8Xyx.js";import"./useAnimationFrame-Cg75LZEs.js";import"./useTransitionStatus-Kd0RIg5w.js";import"./store-CMS19Kdq.js";import"./useValueAsRef-CU6rYCiB.js";import"./safePolygon-DQ8-1cH7.js";import"./useFocus-S7d_z8Pi.js";import"./usePopupHandleStore-DL3hP92D.js";import"./FloatingPortalLite-Dqk1IbrT.js";import"./usePositioner-Dm0_QklR.js";import"./DirectionContext--aLiqhlN.js";/* empty css                            */import"./PopoverPopup-Bto7cBHu.js";import"./useButton-ByW4Oq1S.js";import"./useTriggerFocusGuards-Xs4-5xh5.js";import"./useOpenInteractionType-CxEopp-b.js";import"./inertValue-DK4AOO8V.js";import"./useTriggerSwitchTransition-DEZScqhx.js";import"./useAnchoredPopupScrollLock-Dn_Obi8a.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bsh8RSE7.js";import"./PreviewCardPopup-BEDyy4D2.js";import"./use-group-length-CPXwUHax.js";import"./ProxyLoader-mWRbMw4u.js";import"./useTranslation-B4ku_A5i.js";import"./Typography-C1N4Xi46.js";import"./tooltip-CDFtYcig.js";import"./x-DeUujwDS.js";import"./chevron-down-CECGmE4P.js";import"./check-DFbhTpJr.js";import"./DirectionProvider-BOFOV4c9.js";import"./chevron-up-DJ76OAEl.js";import"./SelectSeparator-BE4mfXj8.js";import"./ListboxSeparator-6ED2YmRg.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BYwke4bE.js";import"./getPseudoElementBounds-Dgfsz0i9.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CKJD1rxT.js";import"./CompositeList-UZ7mYvBz.js";import"./useCompositeListItem-R-evizpM.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DsyfhRp4.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
