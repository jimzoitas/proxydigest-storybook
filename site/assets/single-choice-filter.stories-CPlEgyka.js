import{j as i,r as m}from"./iframe-BcOYpcWY.js";import{S as l,F as p}from"./single-choice-filter-CUiu4Bze.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-JrajUbj1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DnpFw_2s.js";import"./createLucideIcon-oqhuIa7W.js";import"./AccordionPanel-BA8QO25b.js";import"./useControlled-BI4SCaje.js";import"./useIsoLayoutEffect-BZQ-c3vJ.js";import"./useRenderElement-DyMwniRW.js";import"./CompositeList-MLxddMaW.js";import"./useCompositeListItem-CuTiWwBv.js";import"./useBaseUiId-DGXb0Vn4.js";import"./reason-parts-Dvg5ymzG.js";import"./useCollapsiblePanel-D7kqYQ0G.js";import"./useTransitionStatus-BWwT8Lu0.js";import"./useAnimationFrame-2IxUcZnP.js";import"./useOnMount-DkTDPH5D.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-8I7vJMK6.js";import"./useValueAsRef-CP3rzHTb.js";import"./useOpenChangeComplete-CGuSsvzL.js";import"./index-BwTSj64y.js";import"./index-BWR1lI4J.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-3Uf1TgzP.js";import"./RadioGroup-BvoUOq_p.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-C--XwkyH.js";import"./CompositeRoot-C2MtsfBc.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DZu-9df0.js";import"./CompositeItem-yPxXGEHP.js";import"./useCompositeItem-Dvuo75yx.js";import"./FieldItemContext-Dza7nArK.js";import"./useAriaLabelledBy-DoTl4j-W.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-EyebiAzX.js";import"./radio-group-D5IU0HSt.js";/* empty css                 */import"./check-tLvhnelE.js";import"./circle-Diu4ebDy.js";import"./RadioIndicator-Dbt1ReDu.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
