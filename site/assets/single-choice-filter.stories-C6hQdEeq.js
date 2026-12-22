import{j as i,r as m}from"./iframe-immX5XYj.js";import{S as l,F as p}from"./single-choice-filter-B2B9T5Cy.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BBlRltBf.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DA_cotCf.js";import"./createLucideIcon-5PtV2NKY.js";import"./AccordionPanel-BdIvNwTG.js";import"./useControlled-BGWxVOHE.js";import"./useIsoLayoutEffect-4fEr3e79.js";import"./useRenderElement-BafIqLDt.js";import"./CompositeList-lYZXTkRG.js";import"./useCompositeListItem-BPDp4TWg.js";import"./useBaseUiId-BoyN5mhH.js";import"./reason-parts-CN0CS1f1.js";import"./useCollapsiblePanel-DrENBXav.js";import"./useTransitionStatus-CEaqHwq2.js";import"./useAnimationFrame-DgRoMwr8.js";import"./useOnMount-YfYh1iFm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-B5GtIAOU.js";import"./useValueAsRef-jzFnt_3N.js";import"./useOpenChangeComplete-C6_S2Bjh.js";import"./index-DBpJbEB6.js";import"./index-uJUyyLxt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DDSMiFMt.js";import"./RadioGroup-B4Lh_BbO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CYYwcy3e.js";import"./CompositeRoot-tjsKOhwh.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BpDjMbUI.js";import"./CompositeItem-O2YYJjOK.js";import"./useCompositeItem-1LKiTsaF.js";import"./FieldItemContext-BPlWwf-A.js";import"./useAriaLabelledBy-Cyt-d13r.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CetZh08j.js";import"./radio-group-DkkeuOC7.js";/* empty css                 */import"./check-DNVGChEx.js";import"./circle-CMIrv7x1.js";import"./RadioIndicator-Tenpfh9q.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
