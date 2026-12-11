import{j as i,r as m}from"./iframe-D4wypHJ6.js";import{S as l,F as p}from"./single-choice-filter-bZAyRQWn.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-hfTrG3md.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-C12RVIOU.js";import"./createLucideIcon-CgbRoxkD.js";import"./AccordionPanel-vDSFMqQe.js";import"./useControlled-ObWIWxtg.js";import"./useIsoLayoutEffect-xuSdYMOu.js";import"./useRenderElement-DkSZA_VI.js";import"./CompositeList-x-ucRO4p.js";import"./useCompositeListItem-ak5LgBqH.js";import"./useBaseUiId-PGIT4f3H.js";import"./reason-parts-CvUKBuVG.js";import"./useCollapsiblePanel-Bd9BzaSQ.js";import"./useTransitionStatus-COxHqkq2.js";import"./useAnimationFrame-D9m7YVkp.js";import"./useOnMount-BYiJwIWV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-ChnTSlWy.js";import"./useValueAsRef-B2_5_9Eu.js";import"./useOpenChangeComplete-BXkpgCRj.js";import"./index-BrPsrRZX.js";import"./index-Bj56nrCu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-93xT5wkQ.js";import"./RadioIndicator-aVuGdN3k.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-CEn8YQi_.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BjtbnZL7.js";import"./useSetFieldFocused-C_5qyDOj.js";import"./useValueChanged-Dm6jjCCs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-BoPABKR_.js";import"./useCompositeItem-D94hcwGm.js";import"./FieldItemContext-C6oYc4K4.js";import"./useAriaLabelledBy-ag-OpAlq.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-CHbRmZmB.js";/* empty css                 */import"./check-B5VOXq6t.js";import"./circle-D51azR2n.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
