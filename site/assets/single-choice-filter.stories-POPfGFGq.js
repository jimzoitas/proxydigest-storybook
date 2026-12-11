import{j as i,r as m}from"./iframe-Bh2O1w89.js";import{S as l,F as p}from"./single-choice-filter-CMiugrLx.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-mloXyQtS.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BW1UqFwo.js";import"./createLucideIcon-CgQKyCtd.js";import"./AccordionPanel-CDW41RnT.js";import"./useControlled-CW5y6WsV.js";import"./useIsoLayoutEffect-Dnb_L8lt.js";import"./useRenderElement-Dnvfbt_9.js";import"./CompositeList-FzQLvtxh.js";import"./useCompositeListItem-BnyAPrrL.js";import"./useBaseUiId-CWj62lck.js";import"./reason-parts-BD20FX2d.js";import"./useCollapsiblePanel-Divmx7BU.js";import"./useTransitionStatus-DFxLnNGS.js";import"./useAnimationFrame-DYP9xRPL.js";import"./useOnMount-1PPtN531.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CH00F4E0.js";import"./useValueAsRef-DFM8tvXY.js";import"./useOpenChangeComplete-B4XpsXg-.js";import"./index-CFZp5eYp.js";import"./index-CsIYo0l3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BuKQ89sR.js";import"./RadioIndicator-CtTNKjb8.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-DHLHyVJq.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DT8lMqOG.js";import"./useSetFieldFocused-KwFcTbld.js";import"./useValueChanged-BjnZnRMI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-B__6TviG.js";import"./useCompositeItem-BgDzAufu.js";import"./FieldItemContext-Cv1jeVx3.js";import"./useAriaLabelledBy-CTvUdB-7.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-Vj8FbTUw.js";/* empty css                 */import"./check-Dh8aGcdj.js";import"./circle-DRqwBawr.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const pe=["Owner","RestoredSelection"];export{a as Owner,o as RestoredSelection,pe as __namedExportsOrder,me as default};
