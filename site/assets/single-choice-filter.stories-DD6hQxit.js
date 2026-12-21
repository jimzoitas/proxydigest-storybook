import{j as i,r as m}from"./iframe-L_L2jDLU.js";import{S as l,F as p}from"./single-choice-filter-D4oi58cW.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-ChKXU6gQ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-B_vWzhL8.js";import"./createLucideIcon-MQepE6jg.js";import"./AccordionPanel-tEuA4e2x.js";import"./useControlled-CZMrpmhb.js";import"./useIsoLayoutEffect-DudL6L7p.js";import"./useRenderElement-DJTwnJG3.js";import"./CompositeList-Ca6s0Z_9.js";import"./useCompositeListItem-C5QhXbgq.js";import"./useBaseUiId-CqgZ9cq7.js";import"./reason-parts-BFabCsQ4.js";import"./useCollapsiblePanel-Ck6bq34c.js";import"./useTransitionStatus-BXD3_2Qy.js";import"./useAnimationFrame-CDKjiY5B.js";import"./useOnMount-C93hZwRJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CTK5VUh6.js";import"./useValueAsRef-Bsdll4pw.js";import"./useOpenChangeComplete-ClKrWuQK.js";import"./index-CkpXmN27.js";import"./index-D8isEvQF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DY9ayhLi.js";import"./RadioGroup-w_l0tRdS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-D5bJ8qRW.js";import"./CompositeRoot-BKu5GJbL.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DhMZjkDG.js";import"./CompositeItem-BdUR1V4z.js";import"./useCompositeItem-DVWN4yK9.js";import"./FieldItemContext-QGuUu33n.js";import"./useAriaLabelledBy-BotHIxtK.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Crn8AXog.js";import"./radio-group-zMx-PuW1.js";/* empty css                 */import"./check--5rsf0vQ.js";import"./circle-CuIA4MfA.js";import"./RadioIndicator-MysYwj-u.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
