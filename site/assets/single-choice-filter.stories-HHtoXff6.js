import{j as i,r as m}from"./iframe-Dp9CunYc.js";import{S as l,F as p}from"./single-choice-filter-DXXOxpNQ.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DAjR6jmp.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-ZkBR3vRr.js";import"./createLucideIcon-DU9i4hvi.js";import"./AccordionPanel-CD6nAg6z.js";import"./useControlled-DTC6qiWK.js";import"./useIsoLayoutEffect-QOxjTB-R.js";import"./useRenderElement-BMQS2B-O.js";import"./CompositeList-DtOTbQgy.js";import"./useCompositeListItem-C9rKeyov.js";import"./useBaseUiId-DVRZtKqT.js";import"./reason-parts-DBE8CJDB.js";import"./useCollapsiblePanel-58bI6JZ-.js";import"./useTransitionStatus-DqvTOJn5.js";import"./useAnimationFrame-BuJhLcAI.js";import"./useOnMount-CfUXkhXA.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CmSkCxUl.js";import"./useValueAsRef-CGJqoy0V.js";import"./useOpenChangeComplete-Xtsln21q.js";import"./index-BkFKpZNR.js";import"./index-CHo2YtzX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BaklwHI2.js";import"./RadioGroup-o7Su7fgp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BKaLimBJ.js";import"./CompositeRoot-Bzcu4UOD.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BwWkOPBU.js";import"./CompositeItem-CtWAyGIy.js";import"./useCompositeItem-YWDZImG9.js";import"./FieldItemContext-zZBw8wVm.js";import"./useAriaLabelledBy-CUsyqXin.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Ue9AWlmU.js";import"./radio-group-DdLSPkWY.js";/* empty css                 */import"./check-DHNDAnMD.js";import"./circle-Ba2JC12j.js";import"./RadioIndicator-Vmzkx-12.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
