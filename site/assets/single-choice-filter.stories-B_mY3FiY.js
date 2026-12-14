import{j as i,r as m}from"./iframe-LJEozY43.js";import{S as l,F as p}from"./single-choice-filter-BlcACFWJ.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BgTgMa4f.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CxTyIHzq.js";import"./createLucideIcon-YTYhaGKu.js";import"./AccordionPanel-DmtYfYdf.js";import"./useControlled-BeHzGl-Y.js";import"./useIsoLayoutEffect-E7CHOYlp.js";import"./useRenderElement-Co2KwXVL.js";import"./CompositeList-BzYF7_Fy.js";import"./useCompositeListItem-BQsQZKRZ.js";import"./useBaseUiId-qNGQFyYy.js";import"./reason-parts-Dk1OIPUT.js";import"./useCollapsiblePanel-0TDYQml7.js";import"./useTransitionStatus-BMdrFcf-.js";import"./useAnimationFrame-D5ZUIULg.js";import"./useOnMount-CY5gKTBz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BOe9QgIO.js";import"./useValueAsRef-BfEoZfqo.js";import"./useOpenChangeComplete-DlzS8jFy.js";import"./index-BupiwI5b.js";import"./index-fxMz_jEA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CASrFK9P.js";import"./RadioGroup-DHDQ2kSz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DSeYtrHq.js";import"./CompositeRoot-CSUCrhVX.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-B4w9uAJA.js";import"./CompositeItem-DNfxkTQh.js";import"./useCompositeItem-CciDqKB3.js";import"./FieldItemContext-D_0XZVEj.js";import"./useAriaLabelledBy-BLGRQzZQ.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-lZxdCE1y.js";import"./radio-group-YKTf_5f-.js";/* empty css                 */import"./check-BCI_0C7X.js";import"./circle-CSN3kne0.js";import"./RadioIndicator-B_Nc80If.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
