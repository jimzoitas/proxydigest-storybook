import{C as g}from"./float-button-DS7Ssm9K.js";import{P as u}from"./plus-W8qMWfd7.js";import{D as m}from"./download-iT4uH9Ed.js";import{S as b}from"./settings-2-Bwf7Ed29.js";import"./iframe-BPeajDLF.js";import"./preload-helper-PPVm8Dsz.js";import"./button-cdMVW2MV.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Dwg1s8vz.js";import"./useRender-fAgiKdFq.js";import"./useRenderElement-D7Hz2IRQ.js";import"./Indicator-BLISJSGm.js";import"./cn-a2cGjBH1.js";import"./Button-CFFvQ2Ym.js";import"./useButton-CskMvgoJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DgIeVCz7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-LDK-Erxn.js";import"./createLucideIcon-CYtyuvSx.js";import"./useTranslation-CEtTCaPf.js";import"./chevron-down-yg6KthW3.js";const{expect:t,fn:s,userEvent:p,within:y}=__STORYBOOK_MODULE_TEST__,U={title:"Components/Triggers/Floating Actions",id:"components-actions-floating-actions",component:g,tags:["autodocs"],args:{actions:[{icon:u,label:"Add local item",onClick:s()},{icon:m,label:"Export example",onClick:s()}]},argTypes:{actions:{control:!1},icon:{control:!1}},parameters:{docs:{description:{component:"The actual fixed floating action group accepts actions [{icon,label,onClick}] and optional icon. Its native trigger exposes expanded state; each action has its own accessible label. Collapsed controls remain mounted for the authored staggered animation but are inert and hidden from accessibility navigation. Activating an action invokes the host callback once, collapses and returns keyboard focus to the trigger. Supply unique meaningful labels and keep navigation/persistence/permissions in the host. The fixed bottom-right location and 50ms per-item animation are intentional product behavior. Empty groups preserve the existing toggle but offer no actions; hosts should omit the group when no actions are available."}}}},o={},a={play:async({canvasElement:l,args:d})=>{const c=y(l),e=c.getByRole("button",{name:"Open menu"});e.focus(),await p.keyboard("{Enter}"),await t(e).toHaveAttribute("aria-expanded","true"),c.getByRole("button",{name:"Add local item"}).focus(),await p.keyboard("{Enter}"),await t(d.actions[0].onClick).toHaveBeenCalledTimes(1),await t(e).toHaveAttribute("aria-expanded","false"),await t(e).toHaveFocus()}},n={args:{actions:[]}},r={args:{icon:b,actions:[{icon:m,label:"Export example",onClick:s()}]}},i={parameters:{docs:{description:{story:"Trigger → animated action stack → host callback. Labels are the only action text exposed in this icon-only presentation."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    const trigger = c.getByRole("button", {
      name: "Open menu"
    });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const action = c.getByRole("button", {
      name: "Add local item"
    });
    action.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.actions[0].onClick).toHaveBeenCalledTimes(1);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    actions: []
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    icon: Settings2,
    actions: [{
      icon: Download,
      label: "Export example",
      onClick: fn()
    }]
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Trigger → animated action stack → host callback. Labels are the only action text exposed in this icon-only presentation."
      }
    }
  }
}`,...i.parameters?.docs?.source}}};const Y=["Playground","KeyboardAction","Empty","CustomIcon","Anatomy"];export{i as Anatomy,r as CustomIcon,n as Empty,a as KeyboardAction,o as Playground,Y as __namedExportsOrder,U as default};
