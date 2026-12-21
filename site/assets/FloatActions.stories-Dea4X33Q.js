import{C as g}from"./float-button-CcOciGmz.js";import{P as u}from"./plus-DmVWxlYC.js";import{D as m}from"./download-DndTD8h4.js";import{S as b}from"./settings-2-BbF8M6KE.js";import"./iframe-BljgErXe.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C2tMgAYx.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-m8fhusil.js";import"./useRender-Bo6MnhBr.js";import"./useRenderElement-Dn5xL1n0.js";import"./Indicator-CiCiHonC.js";import"./cn-a2cGjBH1.js";import"./Button-B3TKnsrV.js";import"./useButton-cA-lhAxu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-SDfA5RFh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DsTbQeFv.js";import"./createLucideIcon-_Y3dXDYw.js";import"./useTranslation-DOlUuXHz.js";import"./chevron-down-IwH_yOCk.js";const{expect:t,fn:s,userEvent:p,within:y}=__STORYBOOK_MODULE_TEST__,U={title:"Components/Triggers/Floating Actions",id:"components-actions-floating-actions",component:g,tags:["autodocs"],args:{actions:[{icon:u,label:"Add local item",onClick:s()},{icon:m,label:"Export example",onClick:s()}]},argTypes:{actions:{control:!1},icon:{control:!1}},parameters:{docs:{description:{component:"The actual fixed floating action group accepts actions [{icon,label,onClick}] and optional icon. Its native trigger exposes expanded state; each action has its own accessible label. Collapsed controls remain mounted for the authored staggered animation but are inert and hidden from accessibility navigation. Activating an action invokes the host callback once, collapses and returns keyboard focus to the trigger. Supply unique meaningful labels and keep navigation/persistence/permissions in the host. The fixed bottom-right location and 50ms per-item animation are intentional product behavior. Empty groups preserve the existing toggle but offer no actions; hosts should omit the group when no actions are available."}}}},o={},a={play:async({canvasElement:l,args:d})=>{const c=y(l),e=c.getByRole("button",{name:"Open menu"});e.focus(),await p.keyboard("{Enter}"),await t(e).toHaveAttribute("aria-expanded","true"),c.getByRole("button",{name:"Add local item"}).focus(),await p.keyboard("{Enter}"),await t(d.actions[0].onClick).toHaveBeenCalledTimes(1),await t(e).toHaveAttribute("aria-expanded","false"),await t(e).toHaveFocus()}},n={args:{actions:[]}},r={args:{icon:b,actions:[{icon:m,label:"Export example",onClick:s()}]}},i={parameters:{docs:{description:{story:"Trigger → animated action stack → host callback. Labels are the only action text exposed in this icon-only presentation."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
